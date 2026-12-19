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
const episodeTitle=$('h1').textContent;
const images={
 l275:['layard293','Layard · p. 275','Volume I, chapter VI · PDF image 293. The farewell begins halfway down the page.'],
 m1:['mitford-ii-20','Mitford · p. 1','Volume II, chapter I · PDF image 20. Read the final two lines, then turn to page 2.'],
 m2:['mitford-ii-21','Mitford · p. 2','Volume II, chapter I · PDF image 21. The first two lines complete the farewell.'],
 hamadan:['hamadan','Hamadan · Eugène Flandin','View dated 1840, published in Voyage en Perse in 1851. Wikimedia Commons. The precise meeting place is unknown.'],
 l200:['layard218','Layard · p. 200','Volume I, chapter V · PDF image 218. The selection starts at “At Aleppo”.'],
 m306:['mitford355','Mitford · p. 306','Volume I, chapter IX · PDF image 355. The entry for 2 May begins at the foot of the page.'],
 m307:['mitford356','Mitford · p. 307','Volume I, chapter IX · PDF image 356. The bridge, the raft and the coracle.'],
 m308:['mitford357','Mitford · p. 308','Volume I, chapter IX · PDF image 357. The selection ends after the first paragraph.'],
 bridge:['bridge','Floating bridge, in Baghdad','After Eugène Flandin · Published in 1861, twenty-one years after the journey. Wikimedia Commons.'],
 layard:['layard','Austen Henry Layard','After a chalk drawing by George Frederic Watts, 1848. Wikimedia Commons.'],
 mitford:['mitford','Edward Ledwich Mitford','Frontispiece of A Land March from England to Ceylon Forty Years Ago, volume I.'],
 lt:['layard-title','Layard · Title page','Volume I · New York, Longmans, Green, and Co., 1887.'],
 mt:['mitford-title','Mitford · Title page','Volume I · London, W. H. Allen & Co., 1884.'],
 map:['tigris','The Tigris and Euphrates','Layard, Early Adventures, volume II · PDF image 517. Mosul is near the upper left, with Baghdad farther south.']
};
if(hamadan){
 images.mt=['mitford-ii-title','Mitford · Title page','Volume II · London, W. H. Allen & Co., 1884.'];
 images.map[2]='Layard, Early Adventures, volume II · PDF image 517. Find Hamadan below S. Ecbatana in the upper right of the sheet.';
}
let mode,oldFocus,opened,who='both';
const views=['compare','facsimiles','notes','map','timeline','sources'];
function route(){
 const name=location.hash.slice(1);
 mode=views.includes(name)?name:'compare';
 if(modal.open)modal.close();
 const compare=views.indexOf(mode)<3;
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
modal.addEventListener('close',()=>{opened=null;if(oldFocus?.isConnected)oldFocus.focus({preventScroll:true})});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
function picture(id){
 const [file,title,cap]=images[id];
 const pages=hamadan?['l275','m1','m2']:['l200','m306','m307','m308'];
 const bar=pages.includes(id)?pages.map(k=>'<button data-img="'+k+'" aria-pressed="'+(k===id)+'">'+(k.startsWith('l')?'Layard ':'')+k.slice(1)+'</button>').join(''):'';
 show(title,'<div class="surface"><img src="assets/'+file+'.jpg" alt="'+title+'" data-action="zoom"></div><div class="ctrl">'+bar+'<button data-action="zoom">Zoom in</button><a class="small" download href="assets/'+file+'.jpg">Download</a></div><p class="small">'+cap+'</p>','viewer');
 opened=id;
}
function zoom(){
 const s=$('.surface'),zoomed=s.classList.toggle('zoom');
 $('button[data-action=zoom]').textContent=zoomed?'Fit page':'Zoom in';
 if(zoomed){s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;s.scrollTop=(opened==='m1'?1:opened==='m306'?.81:opened?.startsWith('l')?.5:0)*(s.scrollHeight-s.clientHeight)}
}
function note(id){
 const n=$('#'+id);
 show(n.querySelector('h3').textContent,'<div class="kicker">Editorial note</div>'+n.innerHTML.replace(/<h3>.*?<\/h3>/,'')+'<div><button data-action="return" class="mainbtn">Read in parallel</button></div>','note');
 $('[data-action=return]').onclick=()=>{
  modal.close();showWho('both');
  let sel=$('mark[data-note="'+id+'"]');
  const jump=()=>requestAnimationFrame(()=>sel.scrollIntoView({block:'center'}));
  if(mode!=='compare'){window.addEventListener('hashchange',jump,{once:true});go('compare')}else jump()
 }
}
function markState(on){
 document.body.classList.toggle('off',!on);
 $('.toggle').setAttribute('aria-checked',on);
 $$('mark').forEach(el=>{el.tabIndex=on?0:-1;if(on){el.setAttribute('role','button');el.title='Read note · '+$('#'+el.dataset.note+' h3').textContent}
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
 for(const [key,title,opts] of [['size','Text size',[[1.05,'Small'],[1.24,'Standard'],[1.46,'Large']]],['leading','Line spacing',[[1.48,'Compact'],[1.72,'Standard'],[2,'Wide']]],['paper','Page colour',[[false,'Ivory'],[true,'White']]]]){
 inner+='<label>'+title+'</label><div class="ctrl">'+opts.map(([v,label])=>'<button data-pref="'+key+'" data-val="'+v+'" aria-pressed="'+(prefs[key]===v)+'">'+label+'</button>').join('')+'</div>'
 }
 show('Reading settings',inner+'<button class="mainbtn" data-action="close">Done</button>');
}
const refs=hamadan?[
 '“Farewell near Hamadan, 8 August 1840.” The Historical Travel Archive, episode 02. Comparing Austen Henry Layard (1887), vol. I, p. 275, and Edward Ledwich Mitford (1884), vol. II, pp. 1–2.',
 'Layard, Austen Henry. Early Adventures in Persia, Susiana, and Babylonia. Vol. I, chap. VI, p. 275. New York: Longmans, Green, and Co., 1887.',
 'Mitford, Edward Ledwich. A Land March from England to Ceylon Forty Years Ago. Vol. II, chap. I, pp. 1–2. London: W. H. Allen & Co., 1884.'
]:['“Arrival in Baghdad, 2 May 1840.” The Historical Travel Archive, episode 01. Comparing Austen Henry Layard (1887), vol. I, p. 200, and Edward Ledwich Mitford (1884), vol. I, pp. 306–308.','Layard, Austen Henry. Early Adventures in Persia, Susiana, and Babylonia. Vol. I, chap. V, p. 200. New York: Longmans, Green, and Co., 1887.','Mitford, Edward Ledwich. A Land March from England to Ceylon Forty Years Ago. Vol. I, chap. IX, pp. 306–308. London: W. H. Allen & Co., 1884.'];
function cite(i){
 let ref=refs[i];
 if(!i&&location.protocol.startsWith('http')&&!['localhost','127.0.0.1'].includes(location.hostname))ref+=' '+location.origin+location.pathname+'#compare';
 show('Cite this selection','<div class="ctrl">'+['Comparison','Layard','Mitford'].map((v,j)=>'<button data-action="cite" data-index="'+j+'" aria-pressed="'+(j===i)+'">'+v+'</button>').join('')+'</div><p class="citation"></p><button class="mainbtn" data-action="copy">Copy citation</button> <a class="small" download="citation.txt">Download text</a>');
 $('.citation').textContent=ref;
 $('#inside a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(ref);
}
async function copy(){
 let ok=false;
 try{await navigator.clipboard.writeText($('.citation').textContent);ok=true}catch{
 const range=document.createRange();range.selectNodeContents($('.citation'));getSelection().removeAllRanges();getSelection().addRange(range);
 try{ok=document.execCommand('copy')}catch{}
 }
 $('[data-action=copy]').textContent=ok?'Citation copied':'Text selected · Copy manually';
}

const otherPage=hamadan?'index.html':'hamadan.html';
const otherTitle=hamadan?'Arrival in Baghdad':'Farewell near Hamadan';
function entries(doc,isHamadan,path){
 const name=doc.querySelector('h1').textContent;
 const parts=[['layard',isHamadan?'Layard · p. 275':'Layard · p. 200','#layard .prose'],['mitford',isHamadan?'Mitford · pp. 1–2':'Mitford · pp. 306–308','#mitford .prose'],['timeline','Timeline','.chron'],['notes','Editorial notes','.notegrid'],['map','Map','#map'],['sources','Sources & method','#sources']];
 return [[path,'compare',name,doc.querySelector('.hero-content').textContent],...parts.map(([key,label,selector])=>
  [path,key,(isHamadan?'02':'01')+' · '+label,doc.querySelector(selector).textContent])];
}
let otherEntries;
function search(){
 show('Search the archive','<input type="search" aria-label="Search the archive" placeholder="Try Shavarin, raft or Hamadan" autocomplete="off"><div id="results" aria-live="polite"></div>');
 const input=$('#inside input'),ul=$('#results');input.focus();
 const current=entries(document,hamadan,'');
 const fallback=[[otherPage,'compare',otherTitle,hamadan?'2 May 1840 · Baghdad, Bagdad, Tigris, Mosul, Nimroud, bridge, raft, Residency':'8 August 1840 · Hamadan, Shaverin, Shavarin, Bushire, Kandahar, French officers, camp fires']];
 function results(){
  const words=input.value.trim().toLowerCase();
  const query=['bagdad','baghdad','bagdá'].includes(words)?/bagh?dad/i:['shaverin','shavarin','sheverin'].includes(words)?/shav[ae]rin/i:null;
  ul.replaceChildren();
  const all=current.concat(otherEntries||fallback);
  for(const [path,key,name,raw] of all){
   if(!words&&key!=='compare')continue;
   const text=raw.replace(/\s+/g,' ').trim();
   const index=query?text.search(query):text.toLowerCase().indexOf(words);
   if(index<0&&!name.toLowerCase().includes(words))continue;
   const el=document.createElement('button');el.className='result';const label=document.createElement('span');label.textContent=name;el.append(label);
   el.append((index>37?'…':'')+text.slice(Math.max(index-37,0),Math.max(index,0)+95)+(text.length>Math.max(index,0)+95?'…':''));
   el.onclick=()=>{modal.close();if(path)location.href=path+'#'+key;else go(key)};ul.append(el)
  }
  if(!ul.children.length)ul.textContent='No passages found. Try a shorter word or a different spelling.'
 }
 input.oninput=results;results();
 if(!otherEntries&&location.protocol.startsWith('http')){
  fetch(otherPage).then(r=>{if(!r.ok)throw Error();return r.text()}).then(html=>{
   otherEntries=entries(new DOMParser().parseFromString(html,'text/html'),!hamadan,otherPage);
   if(input.isConnected)results()
  }).catch(()=>{ /* The two episode links still work offline. */ });
 }
}
const places=hamadan?[
 ['Baghdad','The two men arrived together on 2 May. Mitford records the change of boats at the bridge.','m307'],
 ['Hamadan','Layard says he returned here after the meal. The sheet labels Hamadan below “S. Ecbatana”. Neither traveller gives enough detail here to place Shaverin or Shavarin precisely.','l275']
]:[['Mosul','Layard describes descending the Tigris from Mosul on a raft. His short account gives no departure date from this city.','l200'],['Nimroud','Layard recalls visiting the ruins on the river journey. He refers to his earlier book for the fuller account. The map labels the site “Nimrud”.','l200'],['Baghdad','The travellers reached Baghdad on 2 May 1840. Mitford describes the entry from the north, the bridge of boats and a landing near the Residency. The map locates the city. The precise landing site remains uncertain.','m307']];
function place(i){
 const [title,desc,k]=places[i];$$('[data-place]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.place==i));
 if(hamadan&&k==='m307'){
  $('#placetext').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><a href="index.html#map">See the river journey in episode 01</a>';return;
 }
 $('#placetext').innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><button data-img="'+k+'">'+images[k][1]+'</button>';
}
const actions={cite:el=>cite(Number(el.dataset.index||0)),copy,search,settings,zoom,close:()=>modal.close(),highlights:()=>{prefs.highlights=!prefs.highlights;apply()},foot:()=>show('Layard’s footnote 5','<div class="textpanel"><p>“Chapter i.”</p><p>Layard directs the reader to chapter I of his earlier work, <em>Nineveh and its Remains</em>.</p><button class="outlined" data-img="l200">Inspect page 200</button></div>')};
document.addEventListener('click',e=>{
 const b=e.target.closest('button, [data-img],mark, a[href^="#"], [data-action]');
 if(!b)return;
 const d=b.dataset;
 if(d.img){e.preventDefault();picture(d.img)}
 else if(d.action)actions[d.action](b);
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
