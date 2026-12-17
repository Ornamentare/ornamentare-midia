/* Ornamentare · visual pos-Black (skin) · v1 17/12/2026 */
(function(){
var d=document,H=d.documentElement;H.classList.add('s-on');
var BASE='https://loja.ornamentare.com.br';
var IC={
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5h2l2 11h11l2-8H7"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>',
 menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 prev:'<svg viewBox="0 0 16 28" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M13 2L3 14l10 12"/></svg>',
 next:'<svg viewBox="0 0 16 28" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 2l10 12L3 26"/></svg>'
};
var CATS=[
 {n:'Lou\u00e7as',u:'/loucas-',k:'louc'},
 {n:'Metais',u:'/metais-',k:'meta'},
 {n:'Linhas Assinadas',u:'/linhas-assinadas',k:'linhas'},
 {n:'Porcelanatos',u:'/porcelanatos-2493',k:'porcel'},
 {n:'Outlet',u:'/outlet-',k:'outlet'}
];
var SLIDES=[
 {id:'51327',t:'A eleg\u00e2ncia<br>das formas',s:'Novas cores e formas de cubas Deca, a pronta entrega.',u:'/loucas-'},
 {id:'35115',t:'Metais que<br>acendem o espa\u00e7o',s:'Acabamentos Gold, Red Gold, Black e Cromado, com garantia de f\u00e1brica Deca.',u:'/metais-'},
 {id:'44393',t:'Design<br>assinado',s:'Pe\u00e7as de Jader Almeida, Arthur Casas, Ricardo Bello Dias e Osvaldo Tenorio.',u:'/linhas-assinadas'},
 {id:'51579',t:'Superf\u00edcies<br>de grande formato',s:'Porcelanatos com pre\u00e7o por m\u00b2 no site e reserva do lote pelo WhatsApp.',u:'/porcelanatos',tile:1,m2:1},
 {id:'34966',t:'Outlet<br>Ornamentare',s:'Pe\u00e7as com pre\u00e7o de oportunidade, enquanto durar o estoque.',u:'/outlet-',np:1}
];
var TILES=[{id:'51393'},{id:'37453'},{id:'44393'},{id:'51573',tile:1},{id:'34966'}];
function el(h){var t=d.createElement('div');t.innerHTML=h.trim();return t.firstChild}
function fm(v){v=+v;return 'R$ '+v.toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function q(s,r){return (r||d).querySelector(s)}
function qa(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
var cache={};try{cache=JSON.parse(sessionStorage.getItem('s-prod-v2')||'{}')}catch(e){}
function prod(id){
 if(cache[id]&&cache[id].t>Date.now()-9e5)return Promise.resolve(cache[id]);
 return fetch('/web_api/products/'+id).then(function(r){return r.json()}).then(function(j){var p=j.Product||{};var im=(p.ProductImage&&p.ProductImage[0])||{};
  var o={t:Date.now(),n:p.name||'',p:+p.price||0,pp:+p.promotional_price||0,img:im.https||'',u:(p.url&&p.url.https)||'',a:p.available};
  cache[id]=o;try{sessionStorage.setItem('s-prod-v2',JSON.stringify(cache))}catch(e){}return o});
}
function curPrice(o){return o.pp>0&&o.pp<o.p?o.pp:o.p}
function inst(p){var n=Math.min(6,Math.floor(p/100+1e-9));return n>=2?'em at\u00e9 '+n+'x sem juros \u00b7 5% off no Pix':'5% off no Pix'}

/* ---------- topo ---------- */
function header(){
 if(q('.s-head'))return;
 var oh=q('.o-header');if(!oh)return;
 var logoSvg=(q('.o-logo svg.o-mono')||q('.o-logo svg')||{}).outerHTML||'';
 var acc=(qa('.o-header a').filter(function(a){return /entrar|minha conta|conta/i.test(a.textContent)})[0]||{}).href||BASE+'/central-do-cliente';
 var cartA=q('.o-cartl')||q('.o-header a[href*="carrinho"]');var cartU=cartA?cartA.href:BASE+'/loja/carrinho.php?loja=1229174';
 var cn=cartA?(cartA.textContent.match(/\d+/)||['0'])[0]:'0';
 var sf=q('.o-header form')||q('form.search-header');var act=sf?sf.getAttribute('action'):'/loja/busca.php';var hid='';
 if(sf)qa('input[type=hidden]',sf).forEach(function(i){hid+='<input type="hidden" name="'+i.name+'" value="'+i.value+'">'});
 var inp=sf&&q('input:not([type=hidden])',sf);var nm=inp?inp.name:'palavra_busca';
 var path=location.pathname;
 var subs={};qa('.o-drawer-list details').forEach(function(dt){var s=q('summary',dt);var t=(s?s.textContent:'').trim().toLowerCase();subs[t]=qa('ul a',dt).map(function(a){return '<a href="'+a.href+'">'+a.textContent.trim()+'</a>'}).join('')});
 var nav=CATS.map(function(c){var on=path.indexOf(c.u.replace(/-$/,''))===0?' class="on"':'';var key=Object.keys(subs).filter(function(k){return k.indexOf(c.n.toLowerCase().slice(0,5))===0})[0];var sub=key&&subs[key]?'<div class="s-sub"><a class="s-all" href="'+c.u+'">Ver tudo em '+c.n+'</a>'+subs[key]+'</div>':'';return '<li><a'+on+' href="'+c.u+'">'+c.n+'</a>'+sub+'</li>'}).join('');
 var form='<form class="s-search" action="'+act+'" method="get" role="search">'+IC.search+hid+'<input name="'+nm+'" type="search" placeholder="Buscar produto, linha ou c\u00f3digo" aria-label="Buscar"></form>';
 var util=el('<div class="s-util"><div class="s-util-in"><span>At\u00e9 6x sem juros</span><span>5% de desconto no Pix</span><span>Pronta entrega</span><span>Frete gr\u00e1tis em SP acima de R$ 1.000</span></div></div>');
 var hd=el('<header class="s-head"><div class="s-head-in"><button class="s-ic s-burger" type="button" aria-label="Abrir menu">'+IC.menu+'</button><a class="s-logo" href="/" aria-label="Ornamentare">'+logoSvg+'<b>ORNAMENTARE</b></a><nav class="s-nav" id="s-nav" aria-label="Categorias"><ul>'+nav+'</ul></nav>'+form+'<div class="s-icons"><a class="s-ic s-acc" href="'+acc+'" aria-label="Minha conta">'+IC.user+'</a><a class="s-ic" href="'+cartU+'" aria-label="Carrinho">'+IC.cart+(cn!=='0'?'<i>'+cn+'</i>':'')+'</a></div></div>'+form.replace('class="s-search"','class="s-search s-msearch"')+'</header>');
 oh.parentNode.insertBefore(hd,oh);hd.parentNode.insertBefore(util,hd);
 var ms=q('.s-msearch',hd);ms.style.display='none';
 q('.s-burger',hd).addEventListener('click',function(){var b=q('[data-o-menu-open]')||q('.o-burger');if(b){b.click()}else{var dr=q('.o-drawer');if(dr)dr.classList.add('open')}});
 if(window.matchMedia('(max-width:900px)').matches)ms.style.display='flex';
}
/* ---------- home ---------- */
function isHome(){return location.pathname==='/'||location.pathname===''||!!q('.o-amb-sec')}
function hero(){
 if(q('.s-hero')||!isHome())return;
 var main=q('main.o-main')||q('main');if(!main)return;
 var dots='',sl='';SLIDES.forEach(function(s,i){sl+='<div class="s-slide'+(i?'':' on')+'" data-i="'+i+'"><div class="s-slide-in"><div class="s-slide-txt"><h2>'+s.t+'</h2><p>'+s.s+'</p><div class="s-pp"></div><a class="s-btn" href="'+s.u+'">'+(s.np?'Ver outlet':'Comprar')+'</a></div><div class="s-slide-img'+(s.tile?' s-tile':'')+'"></div></div></div>';dots+='<button type="button" aria-label="Banner '+(i+1)+'"'+(i?'':' class="on"')+'></button>'});
 var hr=el('<section class="s-hero" aria-label="Destaques"><div class="s-slides">'+sl+'</div><button class="s-arr p" type="button" aria-label="Anterior">'+IC.prev+'</button><button class="s-arr n" type="button" aria-label="Pr\u00f3ximo">'+IC.next+'</button><div class="s-dots">'+dots+'</div></section>');
 var cats=el('<div class="s-cats">'+CATS.map(function(c,i){return '<a class="s-cat" href="'+(c.k==='porcel'?'/porcelanatos':c.u)+'"><div class="s-cat-ph'+(TILES[i].tile?' s-tile':'')+'"></div><span>'+c.n+'</span></a>'}).join('')+'</div>');
 main.insertBefore(cats,main.firstChild);main.insertBefore(hr,main.firstChild);
 var cur=0,ss=qa('.s-slide',hr),ds=qa('.s-dots button',hr),tm;
 function go(i){cur=(i+ss.length)%ss.length;ss.forEach(function(s,k){s.classList.toggle('on',k===cur)});ds.forEach(function(s,k){s.classList.toggle('on',k===cur)})}
 function auto(){clearInterval(tm);tm=setInterval(function(){go(cur+1)},6000)}
 q('.s-arr.p',hr).onclick=function(){go(cur-1);auto()};q('.s-arr.n',hr).onclick=function(){go(cur+1);auto()};
 ds.forEach(function(b,k){b.onclick=function(){go(k);auto()}});
 var x0=null;hr.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});hr.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(cur+(dx<0?1:-1));auto()}x0=null});
 auto();
 SLIDES.forEach(function(s,i){prod(s.id).then(function(o){var box=q('.s-slide-img',ss[i]);if(o.img)box.innerHTML='<img src="'+o.img+'" alt="'+o.n.replace(/"/g,'')+'">';
  if(!s.np&&o.p){var cp=curPrice(o);var nm=o.n.replace(/\s+-\s+.*$/,'');q('.s-pp',ss[i]).innerHTML='<span>'+nm+'</span>'+(o.pp>0&&o.pp<o.p?'<s>'+fm(o.p)+'</s>':'')+'<b>'+fm(cp)+(s.m2?'<small style="font-size:13px;font-weight:400">/m\u00b2</small>':'')+'</b>';if(o.u&&!s.m2)q('.s-btn',ss[i]).href=o.u}}).catch(function(){})});
 TILES.forEach(function(t,i){prod(t.id).then(function(o){var b=qa('.s-cat-ph',cats)[i];if(o.img)b.innerHTML='<img src="'+o.img+'" alt="" loading="lazy">'}).catch(function(){})});
 // vitrines: so a primeira, com titulo novo
 var sc=qa('main .o-showcase');sc.forEach(function(s,k){if(k===0){var h2=q('.o-sh h2',s);if(h2)h2.textContent='Novidades & Promo\u00e7\u00f5es';var w=q('.o-w',s)||s;if(!q('.s-more',s))w.appendChild(el('<div class="s-more"><a class="s-btn s-btn-o" href="/loja/busca.php?loja=1229174&palavra_busca=">Ver todos os produtos</a></div>'))}else{s.classList.add('s-hide')}});
 if(!q('.s-why')){var why=el('<section class="s-why"><div class="s-hl"><h2 class="s-h">Por que a Ornamentare</h2></div><div class="s-why-g"><div><b>30 anos</b><em>de mercado</em><p>Selecionando metais, lou\u00e7as e revestimentos de alto padr\u00e3o.</p></div><div><b>Deca Exclusive</b><em>Loja especializada</em><p>Linhas e cores que n\u00e3o est\u00e3o em qualquer loja, com produto original e nota fiscal.</p></div><div><b>500 m\u00b2</b><em>de showroom</em><p>Em S\u00e3o Jos\u00e9 do Rio Preto, para ver e tocar antes de decidir.</p></div></div><div class="s-more"><a class="s-btn" href="https://api.whatsapp.com/send?l=pt&phone=551732015400" target="_blank" rel="noopener">Falar com um consultor no WhatsApp</a></div></section>');
  var last=sc[0]?sc[0]:null;if(last&&last.parentNode)last.parentNode.insertBefore(why,last.nextSibling);else main.appendChild(why)}
}
/* ---------- cards ---------- */
function cards(){qa('.o-card').forEach(function(c){var b=q('.o-card-pr b',c);if(!b)return;var v=+(b.textContent.replace(/[^\d,]/g,'').replace(',','.'));if(!v)return;var t=inst(v);var s=q('.s-in',c);if(!s){s=d.createElement('div');s.className='s-in';var pr=q('.o-card-pr',c);pr.parentNode.insertBefore(s,pr.nextSibling)}if(s.textContent!==t)s.textContent=t;var off=q('.o-off',c);if(off&&off.textContent.indexOf('\u2212')>-1)off.textContent=off.textContent.replace('\u2212','-')})}
/* ---------- produto ---------- */
function pdp(){
 var pc=q('#product-container');if(!pc||q('.s-pdp2'))return;
 var acc=q('.o-acc',pc);if(!acc)return;var ds=qa('details',acc);
 var desc=ds[0]?q('.board_htm',ds[0])||ds[0]:null;var spec=ds[1]?ds[1]:null;
 var box=el('<div class="s-pdp2"><div class="s-d1"><h3 class="s-h">Descri\u00e7\u00e3o</h3></div><div class="s-d2"><h3 class="s-h">Ficha t\u00e9cnica</h3></div></div>');
 if(desc)q('.s-d1',box).appendChild(desc);
 if(spec){qa(':scope > :not(summary)',spec).forEach(function(n){q('.s-d2',box).appendChild(n)})}else q('.s-d2',box).style.display='none';
 pc.parentNode.insertBefore(box,pc.nextSibling);acc.style.display='none';
 var t=q('.o-trust',pc);if(t)t.innerHTML='<span>Produto original<br>com nota fiscal</span><span>Troca em at\u00e9<br>15 dias</span><a href="https://api.whatsapp.com/send?l=pt&phone=551732015400" target="_blank" rel="noopener" style="text-decoration:none"><span style="display:block;height:100%;box-sizing:border-box">D\u00favidas?<br>Fale no WhatsApp</span></a>';
 var sh=q('main .o-showcase h2');if(sh)sh.textContent='Parecidos com este';
}
/* ---------- categoria ---------- */
function cat(){var cb=q('.o-cat-body'),sd=q('.o-side');if(cb&&sd&&sd.parentNode!==cb){cb.insertBefore(sd,cb.firstChild);cb.classList.add('s-hasside');H.classList.add('s-side');var sl=q('.o-selo-dep',sd);if(sl)sl.parentNode.removeChild(sl)}var b2=q('.o-bar2');if(b2&&sd&&!q('.s-depbtn',b2)){var bt=d.createElement('button');bt.type='button';bt.className='s-depbtn';bt.textContent='Departamentos e acabamentos';bt.onclick=function(){sd.classList.toggle('s-open')};b2.insertBefore(bt,b2.firstChild)}var fb=q('.o-filter-btn');var f=cb&&cb.classList.contains('s-hasside')?sd:q('.o-filters');if(fb&&f&&!fb.getAttribute('data-s')){fb.setAttribute('data-s','1');fb.addEventListener('click',function(e){if(window.matchMedia('(max-width:900px)').matches){e.stopPropagation();e.preventDefault();f.classList.toggle('s-open')}},true)}}
/* ---------- rodape ---------- */
function footer(){
 var ft=q('.o-footer');if(!ft||q('.s-foot'))return;
 var logoSvg=(q('.o-logo svg.o-mono')||{}).outerHTML||'';
 var f=el('<div class="s-foot"><div><a class="s-logo" href="/" style="display:inline-flex">'+logoSvg+'<b>ORNAMENTARE</b></a><p>Metais, lou\u00e7as e revestimentos de alto padr\u00e3o h\u00e1 30 anos. Loja Deca Exclusive em S\u00e3o Jos\u00e9 do Rio Preto.</p><p class="s-pay">Cart\u00e3o em at\u00e9 6x sem juros \u00b7 Pix com 5% de desconto \u00b7 Boleto</p></div><div><h4>Loja</h4><a href="/loucas-">Lou\u00e7as</a><a href="/metais-">Metais</a><a href="/linhas-assinadas">Linhas assinadas</a><a href="/porcelanatos">Porcelanatos</a><a href="/outlet-">Outlet</a></div><div><h4>Ajuda</h4><a href="/envio">Entrega e prazos</a><a href="/trocas-e-devolucoes">Trocas e devolu\u00e7\u00f5es</a><a href="/pagamento">Formas de pagamento</a><a href="/central-do-cliente">Meus pedidos</a><a href="/politica-de-privacidade">Pol\u00edtica de privacidade</a></div><div><h4>Atendimento</h4><a href="https://api.whatsapp.com/send?l=pt&phone=551732015400" target="_blank" rel="noopener">WhatsApp (17) 3201-5400</a><a href="tel:1732015400">(17) 3201-5400</a><a href="/a-ornamentare">Showroom em Rio Preto</a><a href="/contato">Contato</a><a href="https://www.instagram.com/ornamentare/" target="_blank" rel="noopener">Instagram</a></div></div>');
 ft.insertBefore(f,ft.firstChild);
}
function drawer(){var l=q('.o-drawer-list');if(!l||q('.s-dout',l))return;var li=d.createElement('li');li.className='s-dout';li.innerHTML='<a href="/outlet-?v=1" style="display:block;padding:16px 0;font-size:17px;color:#2F2118;text-decoration:none;border-bottom:1px solid #ECE8E5">Outlet</a>';l.appendChild(li)}
function run(){try{drawer()}catch(e){}try{header()}catch(e){}try{hero()}catch(e){}try{cards()}catch(e){}try{pdp()}catch(e){}try{cat()}catch(e){}try{footer()}catch(e){}}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',run);setTimeout(run,1500);setTimeout(run,4000);setInterval(function(){try{cards()}catch(e){}},2500);
})();
