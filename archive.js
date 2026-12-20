'use strict';
const $ = s=>document.querySelector(s), $$ = s=>[...document.querySelectorAll(s)];
const icons={
 search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 quote:'M10 5H3v7h4q0 4-4 6v2q7-1 7-10z M22 5h-7v7h4q0 4-4 6v2q7-1 7-10z',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 calendar:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1M7 17h1m3 0h1',
 expand:'M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5',
 columns:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M12 4v16',
 book:'M12 6C8 3 5 4 2 4v15q6-1 10 1 4-2 10-1V4q-6-1-10 2v14',
 scan:'M14 3H5v18h14V8l-5-5v5h5M8.5 12h7m-7 4h7',
 pen:'M3 21l2-9L16 2l5 5-10 11zM13 5l5 5M5 12l6 6M3 21h17',
 chevron:'M6 9l6 6 6-6',close:'M5 5l14 14M19 5L5 19'
};
$$('[data-i]').forEach(el=>el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(el.dataset.i==='quote'?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75"><path d="'+icons[el.dataset.i]+'"/></svg>');
const modal=$('#modal'),inside=$('#inside');
const hamadan=document.body.classList.contains('hamadan');
const pt=document.documentElement.lang==='pt-BR';
const lang=(en,br)=>pt?br:en;
const media=pt?'../assets/':'assets/';
const episodeTitle=$('h1').textContent;
const images={
 hamadan:['hamadan','Hamadan · Eugène Flandin',lang('View dated 1840, published in Voyage en Perse in 1851. Wikimedia Commons. The precise meeting place is unknown.','Vista de 1840, publicada em Voyage en Perse em 1851. Wikimedia Commons. Não se conhece o local exato da despedida.')],
 bridge:['bridge',lang('Floating bridge, in Baghdad','Ponte flutuante em Bagdá'),lang('After Eugène Flandin · Published in 1861, twenty-one years after the journey. Wikimedia Commons.','Gravura baseada em obra de Eugène Flandin e publicada em 1861, 21 anos após a viagem. Wikimedia Commons.')],
 layard:['layard','Austen Henry Layard',lang('After a chalk drawing by George Frederic Watts, 1848. Wikimedia Commons.','Reprodução de um desenho a giz de George Frederic Watts, de 1848. Wikimedia Commons.')],
 mitford:['mitford','Edward Ledwich Mitford',lang('Frontispiece of A Land March from England to Ceylon Forty Years Ago, volume I.','Frontispício de Uma viagem por terra da Inglaterra ao Ceilão, há quarenta anos, volume I.')],
 map:['tigris',lang('The Tigris and Euphrates','O Tigre e o Eufrates'),lang('Layard, Early Adventures, volume II. Mosul is near the upper left, with Baghdad farther south.','Layard, Primeiras aventuras, vol. II. Mossul fica no alto, à esquerda, e Bagdá mais ao sul.')]
};
if(hamadan){
 images.map[2]=lang('Layard, Early Adventures, volume II. Find Hamadan below S. Ecbatana in the upper right of the sheet.','Layard, Primeiras aventuras, vol. II. Hamadan fica abaixo de S. Ecbatana, no alto à direita.');
}
let mode,oldFocus,who='both';
const views=['compare','notes','map','timeline','sources'];
function route(){
 const name=location.hash.slice(1);
 $$('.langbar a').forEach(link=>{link.hash=location.hash});
 mode=views.includes(name)?name:'compare';
 if(modal.open)modal.close();
 const compare=mode==='compare'||mode==='notes';
 $('#reader').hidden=!compare;
 $('.extra').hidden=compare;
 $$('.supplement').forEach(el=>el.hidden=el.id!==mode);
 $('#accounts').hidden=mode!=='compare';
 $('.mobile-switch').hidden=mode!=='compare';
 $('.prefs').hidden=mode!=='compare';
 $$('nav a,.modes a').forEach(a=>{
 const active=a.hash==='#'+(a.closest('nav')&&compare?'compare':mode);
 if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title=(mode==='compare'?episodeTitle:$('#'+mode+' h2').textContent+' · '+episodeTitle)+' · The Historical Travel Archive';
 if(['layard','mitford','p307','p308','p2','reader'].includes(name)&&$('#'+name)){
  showWho(name==='layard'?'layard':name==='reader'?'both':'mitford');
  requestAnimationFrame(()=>$('#'+name).scrollIntoView({block:'start'}));
 }else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route);
function go(m){if(location.hash==='#'+m)route();else location.hash=m}
function showWho(w){
 who=w;
 $$('.mobile-switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.who===w));
 $$('.witness').forEach(el=>el.hidden=matchMedia('(max-width:830px)').matches&&w!=='both'&&el.id!==w);
 $('.mitford').style.marginTop=$('#layard').hidden?'0':'';
}
matchMedia('(max-width:830px)').addEventListener('change',()=>showWho(who));
function show(title,content,cls=''){
 if(!modal.open)oldFocus=document.activeElement;
 modal.className=cls;$('#dialogtitle').textContent=title;inside.innerHTML=content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
modal.addEventListener('close',()=>{if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true})});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
function picture(id){
 const [file,title,cap]=images[id];
 show(title,'<div class="surface"><img src="'+media+file+'.jpg" alt="'+title+'" data-action="zoom"></div><div class="ctrl"><button data-action="zoom">'+lang('Zoom in','Ampliar')+'</button><a class="small" download href="'+media+file+'.jpg">'+lang('Download','Baixar')+'</a></div><p class="small">'+cap+'</p>','viewer');
}
function zoom(){
 const s=$('.surface'),zoomed=s.classList.toggle('zoom');
 $('button[data-action=zoom]').textContent=zoomed?lang('Fit image','Ajustar imagem'):lang('Zoom in','Ampliar');
 if(zoomed){s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=0}
}
function passage(id){
 const target=$('mark[data-note="'+id+'"]');
 if(!target)return;
 if(modal.open)modal.close();
 showWho('both');
 const jump=()=>requestAnimationFrame(()=>{
  target.scrollIntoView({block:'center'});
  target.focus({preventScroll:true});
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   target.animate([{backgroundColor:'#d8b369'},{backgroundColor:'transparent'}],{duration:1750});
  }
 });
 if(mode==='compare')jump();
 else{window.addEventListener('hashchange',jump,{once:true});go('compare')}
}
function note(id){
 const n=$('#'+id);
 const body=n.cloneNode(true);
 body.querySelector('h3').remove();
 body.querySelector('.passage').remove();
 show(n.querySelector('h3').textContent,'<div class="kicker">'+lang('Editorial note','Nota editorial')+'</div>'+body.innerHTML+'<button class="mainbtn" data-passage="'+id+'">'+lang('Read in parallel','Ler em paralelo')+'</button>','note');
}
function markState(on){
 document.body.classList.toggle('off',!on);
 $('.toggle').setAttribute('aria-checked',on);
 $$('mark').forEach(el=>{el.tabIndex=on?0:-1;if(on){el.setAttribute('role','button');el.title=lang('Read note · ','Ler nota · ')+$('#'+el.dataset.note+' h3').textContent}
 else{el.removeAttribute('role');el.title=''}})
}
let prefs={highlights:true,size:1.24,leading:1.72,paper:false};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('hta-reader-v1')||'{}'))}catch{}
function apply(){
 markState(prefs.highlights);document.body.classList.toggle('paper',prefs.paper);
 document.body.style.setProperty('--size',prefs.size+'rem');document.body.style.setProperty('--leading',prefs.leading);
 try{localStorage.setItem('hta-reader-v1',JSON.stringify(prefs))}catch{}
}
function settings(){
 let inner='';
 for(const [key,title,opts] of [['size',lang('Text size','Tamanho do texto'),[[1.05,lang('Small','Pequeno')],[1.24,lang('Standard','Padrão')],[1.46,lang('Large','Grande')]]],['leading',lang('Line spacing','Entrelinhas'),[[1.48,lang('Compact','Compactas')],[1.72,lang('Standard','Padrão')],[2,lang('Wide','Amplas')]]],['paper',lang('Paper in light mode','Papel no tema claro'),[[false,lang('Ivory','Marfim')],[true,lang('White','Branco')]]]]){
 inner+='<label>'+title+'</label><div class="ctrl">'+opts.map(([v,label])=>'<button data-pref="'+key+'" data-val="'+v+'" aria-pressed="'+(prefs[key]===v)+'">'+label+'</button>').join('')+'</div>'
 }
 show(lang('Reading settings','Opções de leitura'),inner+'<button class="mainbtn" data-action="close">'+lang('Done','Concluir')+'</button>');
}
const refs=hamadan?[
 '“Farewell near Hamadan, 8 August 1840.” The Historical Travel Archive, episode 02. Comparing Austen Henry Layard (1887), vol. I, p. 275, and Edward Ledwich Mitford (1884), vol. II, pp. 1–2.',
 'Layard, Austen Henry. Early Adventures in Persia, Susiana, and Babylonia. Vol. I, chap. VI, p. 275. New York: Longmans, Green, and Co., 1887.',
 'Mitford, Edward Ledwich. A Land March from England to Ceylon Forty Years Ago. Vol. II, chap. I, pp. 1–2. London: W. H. Allen & Co., 1884.'
]:['“Arrival in Baghdad, 2 May 1840.” The Historical Travel Archive, episode 01. Comparing Austen Henry Layard (1887), vol. I, p. 200, and Edward Ledwich Mitford (1884), vol. I, pp. 306–308.','Layard, Austen Henry. Early Adventures in Persia, Susiana, and Babylonia. Vol. I, chap. V, p. 200. New York: Longmans, Green, and Co., 1887.','Mitford, Edward Ledwich. A Land March from England to Ceylon Forty Years Ago. Vol. I, chap. IX, pp. 306–308. London: W. H. Allen & Co., 1884.'];
function cite(i){
 let ref=refs[i];
 if(pt){
  if(i===0){
   const date=hamadan?'8 de agosto de 1840':'2 de maio de 1840';
   const pages=hamadan?'vol. I, p. 275, e Edward Ledwich Mitford (1884), vol. II, p. 1–2.':'vol. I, p. 200, e Edward Ledwich Mitford (1884), vol. I, p. 306–308.';
   ref='“'+episodeTitle+', '+date+'”. The Historical Travel Archive, episódio '+(hamadan?'02':'01')+'. Austen Henry Layard (1887), '+pages;
  }else ref=ref.replace('chap.','cap.').replace('pp.','p.').replace('New York','Nova York').replace('London','Londres');
  ref+=' Tradução dos relatos de José Florêncio de Queiroz Neto.';
 }
 if(!i&&location.protocol.startsWith('http')&&!['localhost','127.0.0.1'].includes(location.hostname))ref+=' '+location.origin+location.pathname+'#compare';
 show(lang('Cite this selection','Citar este trecho'),'<div class="ctrl">'+[lang('Comparison','Comparação'),'Layard','Mitford'].map((v,j)=>'<button data-action="cite" data-index="'+j+'" aria-pressed="'+(j===i)+'">'+v+'</button>').join('')+'</div><p class="citation"></p><button class="mainbtn" data-action="copy">'+lang('Copy citation','Copiar citação')+'</button> <a class="small" download="citation.txt">'+lang('Download text','Baixar texto')+'</a>');
 $('.citation').textContent=ref;
 $('#inside a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(ref);
}
async function copy(){
 let ok=false;
 try{await navigator.clipboard.writeText($('.citation').textContent);ok=true}catch{
 const range=document.createRange();range.selectNodeContents($('.citation'));getSelection().removeAllRanges();getSelection().addRange(range);
 try{ok=document.execCommand('copy')}catch{}
 }
 $('[data-action=copy]').textContent=ok?lang('Citation copied','Citação copiada'):lang('Text selected · Copy manually','Texto selecionado · Copie manualmente');
}

const otherPage=hamadan?'baghdad.html':'hamadan.html';
const otherTitle=hamadan?lang('Arrival in Baghdad','Chegada a Bagdá'):lang('Farewell near Hamadan','Despedida perto de Hamadan');
function entries(doc,isHamadan,path){
 const name=doc.querySelector('h1').textContent;
 const parts=[['layard',isHamadan?'Layard · p. 275':'Layard · p. 200','#layard .prose'],['mitford',isHamadan?lang('Mitford · pp. 1–2','Mitford · p. 1–2'):lang('Mitford · pp. 306–308','Mitford · p. 306–308'),'#mitford .prose'],['timeline',lang('Timeline','Cronologia'),'.chron'],['notes',lang('Editorial notes','Notas editoriais'),'.notegrid'],['map',lang('Map','Mapa'),'#map'],['sources',lang('Sources & method','Fontes e método'),'#sources']];
 return [[path,'compare',name,doc.querySelector('.hero-content').textContent],...parts.map(([key,label,selector])=>
  [path,key,(isHamadan?'02':'01')+' · '+label,doc.querySelector(selector).textContent])];
}
let otherEntries;
function search(){
 show(lang('Search the archive','Pesquisar no arquivo'),'<input type="search" aria-label="'+lang('Search the archive','Pesquisar no arquivo')+'" placeholder="'+lang('Try Shavarin, raft or Hamadan','Tente Shavarin, jangada ou Hamadan')+'"  autocomplete="off"><div id="results" aria-live="polite"></div>');
 const input=$('#inside input'),ul=$('#results');input.focus();
 const current=entries(document,hamadan,'');
 const fallback=[[otherPage,'compare',otherTitle,hamadan?lang('2 May 1840 · Baghdad, Bagdad, Tigris, Mosul, Nimroud, bridge, raft, Residency','2 de maio de 1840 · Bagdá, Tigre, Mossul, Nimroud, ponte, jangada, Residência'):lang('8 August 1840 · Hamadan, Shaverin, Shavarin, Bushire, Kandahar, French officers, camp fires','8 de agosto de 1840 · Hamadan, Shaverin, Shavarin, Bushire, Kandahar, oficiais franceses, fogueiras')]];
 function results(){
  const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const words=fold(input.value.trim());
  const query=[/\bbagh?dad?\b/,/\bsh[ae]v[ae]rin\b/,/\bmoss?ul\b/,/\bnimro?ud\b/,/\balepp?o\b/].find(rx=>rx.test(words)&&words.match(rx)[0]===words);
  ul.replaceChildren();
  const all=current.concat(otherEntries||fallback);
  for(const [path,key,name,raw] of all){
   if(!words&&key!=='compare')continue;
   const text=raw.replace(/\s+/g,' ').trim();
   const index=query?fold(text).search(query):fold(text).indexOf(words);
   if(index<0&&!fold(name).includes(words))continue;
   const el=document.createElement('button');el.className='result';const label=document.createElement('span');label.textContent=name;el.append(label);
   el.append((index>37?'…':'')+text.slice(Math.max(index-37,0),Math.max(index,0)+95)+(text.length>Math.max(index,0)+95?'…':''));
   el.onclick=()=>{modal.close();if(path)location.href=path+'#'+key;else go(key)};ul.append(el)
  }
  if(!ul.children.length)ul.textContent=lang('No passages found. Try a shorter word or a different spelling.','Nenhum trecho encontrado. Tente uma palavra mais curta ou outra grafia.')
 }
 input.oninput=results;results();
 if(!otherEntries&&location.protocol.startsWith('http')){
  fetch(otherPage+'?v=4').then(r=>{if(!r.ok)throw Error();return r.text()}).then(html=>{
   otherEntries=entries(new DOMParser().parseFromString(html,'text/html'),!hamadan,otherPage);
   if(input.isConnected)results()
  }).catch(()=>{ /* The two episode links still work offline. */ });
 }
}
const places=hamadan?[
 [lang('Baghdad','Bagdá'),lang('The two men arrived together on 2 May. Mitford records the change of boats at the bridge.','Os dois viajantes chegaram juntos em 2 de maio. Mitford relata a troca de embarcação perto da ponte.'),'river'],
 ['Hamadan',lang('Layard says he returned here after the meal. The sheet labels Hamadan below “S. Ecbatana”. Neither traveller gives enough detail here to place Shaverin or Shavarin precisely.','Layard diz que voltou à cidade após o jantar. Na prancha, Hamadan aparece abaixo de “S. Ecbatana”. Os relatos não permitem localizar com precisão Shaverin ou Shavarin.'),'roads']
]:[[lang('Mosul','Mossul'),lang('Layard describes descending the Tigris from Mosul on a raft. His short account gives no departure date from this city.','Layard conta que desceu o Tigre de jangada a partir de Mossul. Neste trecho, ele não informa a data de partida da cidade.'),'arrival'],['Nimroud',lang('Layard recalls visiting the ruins on the river journey. He refers to his earlier book for the fuller account. The map labels the site “Nimrud”.','Layard recorda a visita às ruínas durante a descida do rio e remete o leitor à sua obra anterior para mais detalhes. No mapa, o lugar aparece como “Nimrud”.'),'nimrud'],[lang('Baghdad','Bagdá'),lang('The travellers reached Baghdad on 2 May 1840. Mitford describes the entry from the north, the bridge of boats and a landing near the Residency. The map locates the city. The precise landing site remains uncertain.','Os viajantes chegaram a Bagdá em 2 de maio de 1840. Mitford descreve a entrada pelo norte, a ponte de barcos e o desembarque perto da Residência. O mapa indica a cidade. O local exato do desembarque permanece incerto.'),'bridge']];
function place(i){
 const [title,desc,k]=places[i];$$('[data-place]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.place==i));
 if(k==='river'){
  $('#placetext').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><a href="baghdad.html#map">'+lang('See the river journey in episode 01','Ver a viagem pelo rio no episódio 01')+'</a>';return;
 }
 $('#placetext').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><button data-note="'+k+'">'+$('#'+k+' h3').textContent+'</button>';
}
const actions={cite:el=>cite(Number(el.dataset.index||0)),copy,search,settings,zoom,close:()=>modal.close(),highlights:()=>{prefs.highlights=!prefs.highlights;apply()},foot:()=>show(lang('Layard’s footnote 5','Nota 5 de Layard'),'<div class="textpanel"><p>'+lang('“Chapter i.”','“Capítulo I.”')+'</p><p>'+lang('Layard directs the reader to chapter I of his earlier work, <em>Nineveh and its Remains</em>.','Layard remete o leitor ao capítulo I de sua obra anterior, <em>Nineveh and its Remains</em>.')+'</p><a class="outlined" href="#sources">'+lang('Sources and original books','Fontes e livros originais')+'</a></div>')};
document.addEventListener('click',e=>{
 const b=e.target.closest('button, [data-img],mark, a[href^="#"], [data-action]');
 if(!b)return;
 const d=b.dataset;
 if(d.img){e.preventDefault();picture(d.img)}
 else if(d.action)actions[d.action](b);
 else if(d.passage)passage(d.passage);
 else if(d.note&&(b.tagName!=='MARK'||prefs.highlights))note(d.note);
 else if(d.who)showWho(d.who);
 else if(d.place!==undefined)place(d.place);
 else if(d.pref){prefs[d.pref]=JSON.parse(d.val);apply();$$('[data-pref="'+d.pref+'"]').forEach(q=>q.setAttribute('aria-pressed',q===b))}
 else if(b.hash){if(d.location!==undefined)place(d.location);if(modal.open)modal.close();if(location.hash===b.hash){e.preventDefault();route()}}
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('mark[role=button]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}
 if(e.key==='/'&&!modal.open&&!e.ctrlKey&&!e.metaKey){e.preventDefault();search()}
});
place(hamadan?1:2);apply();route();
