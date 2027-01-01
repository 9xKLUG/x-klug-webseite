/* 9x KLUG: Verhalten für Startseite und alle Lösungsseiten */
(function(){
  var $=function(id){return document.getElementById(id)},A=function(n){return '/assets/'+n};

  /* ---------- Bücher: Daten stehen in buecher.js ---------- */
  var B=window.BUECHER||[],M=window.BUECHER_BEREICH||{},zwei=B.length>1;
  /* Menü: ab zwei Büchern „Bücher“ statt „Buch“, auf allen Seiten */
  if(zwei)document.querySelectorAll('a[href$="#buch"]').forEach(function(a){if(a.textContent.trim()==='Buch')a.textContent='Bücher'});
  /* Cover mit verschiedenen Formaten gleich hoch zeigen: höhere Cover werden entsprechend schmaler */
  var flach=Math.min.apply(null,B.map(function(b){return b.coverH/b.coverB}));
  function breite(b){return (flach/(b.coverH/b.coverB)).toFixed(4)}
  var PF='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function zu(b,ort){return 'href="'+b.link+'" target="_blank" rel="noopener" data-klick="amazon-'+ort+'-'+b.id+'"'}
  function cover(b,cls,lazy){return '<img'+(cls?' class="'+cls+'"':'')+' src="'+A(b.cover)+'" alt="Buchcover: '+b.name+'" width="'+b.coverB+'" height="'+b.coverH+'" style="--f:'+breite(b)+'"'+(lazy?' loading="lazy"':'')+'>'}
  function kopf(o){return '<div class="sh caps rv"><span class="no">02</span>'+o.bereich+'</div><div class="blk rv"><h2>'+o.zeile+'</h2></div><p class="sub rv">'+o.unter+'</p>'}
  var buch=$('buch'),ort=$('loesung')?'loesung':'startseite';
  if(buch&&B.length===1){
    var b=B[0];
    buch.innerHTML='<div class="wrap">'+kopf(b)+'<div class="book-grid">'+cover(b,'book-cover shot rv',true)+'<div class="rv">'+
      b.text.map(function(t){return '<p>'+t+'</p>'}).join('')+
      '<div class="nums">'+b.zahlen.map(function(z){return '<div><b>'+z[0]+'</b><span>'+z[1]+'</span></div>'}).join('')+'</div>'+
      '<p><strong>'+b.fazit+'</strong></p><div class="btns"><a class="btn" '+zu(b,ort)+'>Bei Amazon ansehen '+PF+'</a>'+
      (b.seiten.length?'<button class="lnk" data-buch="0" data-page="0"><span>Blick ins Buch</span></button>':'')+'</div></div></div>'+
      (b.seiten.length?'<div class="pages-h caps rv"><span>Blick ins Buch</span></div><div class="pages rv">'+b.seiten.map(function(f,i){return '<button data-buch="0" data-page="'+i+'" aria-label="Seite '+(i+1)+' ansehen"><img src="'+A(f)+'" alt="" width="900" height="1350" loading="lazy"></button>'}).join('')+'</div>':'')+'</div>';
  }else if(buch&&zwei){
    buch.innerHTML='<div class="wrap">'+kopf(M)+'<div class="books'+(B.length>2?' drei':'')+'">'+B.map(function(b,i){
      return '<div class="bk rv">'+cover(b,'shot',true)+'<h3>'+(b.ueber||b.titel)+'</h3><p>'+b.satz+'</p><div class="btns"><a class="btn" '+zu(b,ort)+'><span><span class="lang">Bei </span>Amazon<span class="lang"> ansehen</span></span> '+PF+'</a>'+
        (b.seiten.length?'<button class="lnk" data-buch="'+i+'" data-page="0"><span>Blick ins Buch</span></button>':'')+'</div></div>'}).join('')+'</div></div>';
  }

  /* Lösungsseiten: Bücher rechts neben der Lösung (PC) und Leiste unten (Handy) */
  if($('loesung')&&B.length){
    var sp=$('spalte');
    if(sp)sp.innerHTML='<div'+(zwei?' class="zwei'+(B.length>2?' drei':'')+'"':'')+'>'+B.map(function(b){return '<a class="sp" style="display:block" '+zu(b,'spalte')+'>'+cover(b,'shot')+'<b>'+b.titel+'</b><small>'+b.unter+'</small><span class="btn">Amazon '+PF+'</span></a>'}).join('')+'</div>';
    var L=document.createElement('aside');L.className='leiste'+(zwei?' zwei':'');L.setAttribute('aria-label','Bücher von 9x KLUG');
    L.innerHTML=B.slice(0,2).map(function(b){return '<a '+zu(b,'leiste')+'>'+cover(b)+'<span class="t"><b>'+b.titel+'</b>'+(zwei?'<span class="go">Amazon</span>':'<small>'+b.unter+'</small>')+'</span>'+(zwei?'':'<span class="go">Amazon '+PF+'</span>')+'</a>'}).join('');
    document.body.appendChild(L);
    /* weg, sobald der große Buchbereich ins Bild kommt, und darunter auch */
    var lf=function(){L.classList.toggle('weg',buch.getBoundingClientRect().top<innerHeight*.75)};
    lf();addEventListener('scroll',lf,{passive:true});addEventListener('resize',lf);
  }

  /* Klicks auf Amazon in GoatCounter mitzählen (Zeilen „amazon-…“) */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-klick]');
    if(a&&window.goatcounter&&goatcounter.count)goatcounter.count({path:a.dataset.klick,title:'Klick: '+a.dataset.klick,event:true});
  });

  var top=$('top'),f=function(){top.classList.toggle('scrolled',scrollY>8)};f();addEventListener('scroll',f,{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  /* Marker: läuft bei jedem Wieder-Erscheinen und bei Menü-Klick neu */
  function hide(h){h.classList.add('reset');h.classList.remove('mk');void h.offsetWidth;h.classList.remove('reset')}
  var hold=null;
  function replay(h){hold=h;hide(h);clearTimeout(h._t);h._t=setTimeout(function(){hold=null;h.classList.add('mk')},650)}
  var mo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.target===hold)return;if(e.intersectionRatio>=.6)e.target.classList.add('mk');else if(!e.isIntersecting)hide(e.target)})},{threshold:[0,.6]});
  document.querySelectorAll('h2').forEach(function(h){mo.observe(h)});
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){var h=document.querySelector(a.getAttribute('href')+' h2');if(h)replay(h)})});

  /* Marker-Zeile passt immer in eine Zeile */
  function fit(){document.querySelectorAll('h2').forEach(function(h){h.style.fontSize='';var em=h.querySelector('em');if(!em)return;var fs=parseFloat(getComputedStyle(h).fontSize);while((em.offsetWidth>h.clientWidth||h.scrollWidth>h.clientWidth+1)&&fs>14){fs-=1;h.style.fontSize=fs+'px'}})}
  fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);

  function slider(track,onChange){
    var at=function(){return Math.round(track.scrollLeft/track.clientWidth)};
    track.addEventListener('scroll',function(){onChange(at())},{passive:true});
    return {go:function(i,instant){var n=track.children.length;i=Math.max(0,Math.min(n-1,i));track.scrollTo({left:i*track.clientWidth,behavior:instant?'auto':'smooth'})},at:at};
  }

  /* Rätsel zum Mitmachen (nur Startseite) */
  if($('pTrack'))(function(){
  var P=[['quadrate','Quadrate zählen'],['symbole','Symbolrätsel'],['wuerfel','Würfelnetz'],['code','Zahlenschloss'],['zahnrad','Zahnräder']];
  var pi=0,tr=$('pTrack'),dots=$('pDots').children,prev=$('pPrev'),next=$('pNextS');
  var s=slider(tr,function(k){[].forEach.call(dots,function(d,n){d.classList.toggle('on',n===k)});prev.disabled=k===0;next.disabled=k===2});
  function load(){
    var k=P[pi][0],im=tr.children;
    im[0].src=A('r_'+k+'_aufgabe.webp');im[1].src=A('r_'+k+'_loesung.webp');im[2].src=A('r_'+k+'_weg.webp');
    $('pTitle').textContent=P[pi][1];$('pCount').textContent='Rätsel '+(pi+1)+' von '+P.length;
    tr.scrollLeft=0;tr.dispatchEvent(new Event('scroll'));
  }
  prev.onclick=function(){s.go(s.at()-1)};next.onclick=function(){s.go(s.at()+1)};
  $('pNext').onclick=function(){pi=(pi+1)%P.length;load()};
  document.querySelectorAll('.fan a').forEach(function(a){a.addEventListener('click',function(){pi=+a.dataset.p;load()})});
  load();
  })();

  /* Logo-Intro bei den Kanälen (nur Startseite): läuft stumm in Endlosschleife, „Ton an“ startet es einmal von vorn mit Musik, danach stumm weiter */
  if($('intro'))(function(){
    var I=$('intro'),v=I.querySelector('video'),kb=I.querySelector('button'),tx=kb.querySelector('span'),breit=matchMedia('(min-width:760px)'),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var an=false,fertig=ruhig;
    function name(){return 'intro_'+(breit.matches?'9x16':'16x9')}
    function bild(){v.poster=A(name()+(fertig?'_ende':'_start')+'.webp')}
    function knopf(laut){I.classList.toggle('laut',laut);tx.textContent=laut?'Ton aus':'Ton an'}
    function datei(){if(!v.getAttribute('src'))v.src=A(name()+'.mp4')}
    function stumm(){an=false;v.muted=true;v.loop=true;knopf(false)}
    function ende(){fertig=true;stumm()}
    function los(){datei();var p=v.play();if(p)p.catch(function(e){if(e.name==='NotAllowedError'){ende();v.removeAttribute('src');v.load();bild()}})}
    bild();v.loop=true;
    v.addEventListener('ended',function(){stumm();v.currentTime=0;los()});
    kb.onclick=function(){
      if(an){stumm();return}
      an=true;fertig=false;datei();v.loop=false;v.muted=false;v.currentTime=0;knopf(true);los();
    };
    /* Fenster über die Handy-Grenze gezogen: anderes Format laden */
    breit.addEventListener('change',function(){var lief=!!v.getAttribute('src')&&!fertig;if(v.getAttribute('src')){v.pause();stumm();v.removeAttribute('src');v.load()}bild();if(lief)los()});
    new IntersectionObserver(function(es){var r=es[es.length-1];
      if(r.intersectionRatio>=.6){if(!fertig&&v.paused)los()}
      else if(!r.isIntersecting&&!v.paused)v.pause();
    },{threshold:[0,.6]}).observe(I);
  })();

  /* ---------- Fenster: Blick ins Buch und Rätsel groß ---------- */
  var KREUZ='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  function pf(d){return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'}
  function fenster(name,innen,cls){
    var d=document.createElement('div'),zurueck=null;d.className='dlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',name);
    d.innerHTML='<div class="box'+(cls?' '+cls:'')+'"><button class="ib x" aria-label="Schließen">'+KREUZ+'</button>'+innen+'</div>';document.body.appendChild(d);
    var x=d.querySelector('.x');
    function zu(){d.classList.remove('open');if(zurueck)zurueck.focus({preventScroll:true})}
    x.onclick=zu;d.addEventListener('click',function(e){if(e.target===d)zu()});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('open'))zu()});
    return {el:d,auf:function(){zurueck=document.activeElement;d.classList.add('open');x.focus({preventScroll:true})}};
  }
  if(document.querySelector('[data-page]')){
    var F=fenster('Blick ins Buch','<div class="track"></div><div class="box-bar"><button class="ib" aria-label="Zurück">'+pf('M15 6l-6 6 6 6')+'</button><span class="caps" style="color:var(--muted)"></span><button class="ib" aria-label="Weiter">'+pf('M9 6l6 6-6 6')+'</button></div>');
    var bt=F.el.querySelector('.track'),kn=F.el.querySelectorAll('.box-bar .ib'),za=F.el.querySelector('.box-bar span'),N=0;
    var bs=slider(bt,function(k){za.textContent=(k+1)+' / '+N});
    document.querySelectorAll('[data-page]').forEach(function(q){q.addEventListener('click',function(){
      var S=B[+q.dataset.buch].seiten,k=+q.dataset.page;N=S.length;
      bt.innerHTML=S.map(function(f,i){return '<img src="'+A(f)+'" alt="Beispielseite '+(i+1)+'" width="900" height="1350">'}).join('');
      F.auf();bt.scrollLeft=k*bt.clientWidth;za.textContent=(k+1)+' / '+N;
    })});
    kn[0].onclick=function(){bs.go(bs.at()-1)};kn[1].onclick=function(){bs.go(bs.at()+1)};
    addEventListener('keydown',function(e){if(!F.el.classList.contains('open'))return;if(e.key==='ArrowRight')bs.go(bs.at()+1);if(e.key==='ArrowLeft')bs.go(bs.at()-1)});
  }
  var zo=document.querySelector('.zoom');
  if(zo){var zi=zo.querySelector('img'),Z=fenster('Rätsel groß','<img src="'+zi.getAttribute('src')+'" alt="'+zi.alt.replace(/"/g,'&quot;')+'" width="'+zi.getAttribute('width')+'" height="'+zi.getAttribute('height')+'">','gross');zo.onclick=Z.auf}
})();
