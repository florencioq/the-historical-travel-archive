'use strict';
const pt=Number(document.documentElement.lang==='pt-BR'),root=pt?'../':'',t=(a,b)=>pt?b:a;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const main=$('#main'), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const text=s=>s.replace(/\[\^[^\]]+\]|\{lang=[^}]+\}|\*|^> /gm,'');
const translator='José Florêncio de Queiroz Neto';
const books={
 layard:{name:'Austen Henry Layard',short:'Layard',year:1887,pub:'New York, Longmans, Green, and Co.',titles:['Early Adventures in Persia, Susiana, and Babylonia','Primeiras aventuras na Pérsia, Susiana e Babilônia'],
 intro:t('Layard gives the joint journey to Baghdad a single paragraph. His account opens out in the mountains of western Persia, where he lives among the Bakhtiari. In the last chapter he returns to the question that opened his book. How did he first come to excavate at Nineveh?','Layard conta em um parágrafo a viagem em companhia de Mitford até Bagdá. A narrativa se alonga nas montanhas do oeste da Pérsia, onde vive entre os bakhtiaris. No último capítulo, ele retoma a pergunta que abre o livro. Como chegou a escavar em Nínive?')},
 mitford:{name:'Edward Ledwich Mitford',short:'Mitford',year:1884,pub:'London, W. H. Allen & Co.',titles:['A Land March from England to Ceylon Forty Years Ago','Da Inglaterra ao Ceilão'],
 intro:t('Mitford wrote home to his mother as he travelled. His first volume takes the reader from London to Persia, often day by day. The second opens with his farewell to Layard and follows the road through Afghanistan and India to Ceylon.','Mitford escrevia à mãe durante a viagem. O primeiro volume leva o leitor de Londres à Pérsia, muitas vezes dia a dia. O segundo começa com a despedida de Layard e segue pelo Afeganistão e pela Índia até o Ceilão.')}
};
const cats={people:t('People','Pessoas'),places:t('Places','Lugares'),communities:t('Peoples & communities','Povos e comunidades'),belief:t('Religion & belief','Religião e crenças'),events:t('Events','Acontecimentos'),subjects:t('Ideas & subjects','Ideias e temas')};
const episodes=[
 ['baghdad','arrival',t('Arrival in Baghdad','Chegada a Bagdá'),t('2 May 1840','2 de maio de 1840'),'bridge'],
 ['hamadan','farewell',t('Farewell near Hamadan','Despedida perto de Hamadan'),t('8 August 1840','8 de agosto de 1840'),'hamadan']
];
const commons='https://commons.wikimedia.org/wiki/File:';
const source=(b,v,p)=>b==='layard'?'https://archive.org/details/earlyadventuresi0'+v+'laya'+(p?'/page/'+p+'/mode/2up':''):'https://books.google.com/books?hl=en&id='+(v===1?'U_gHAAAAQAAJ':'xg5FAQAAMAAJ')+(p?'&pg='+(/^\d+$/.test(p)?'PA'+p:p==='65 [bis]'?'PA65':'PR'+({vii:7,viii:8,ix:9})[p]):'');
const gallery={
 bridge:[t('Floating bridge, Baghdad','Ponte flutuante, Bagdá'),t('After Eugène Flandin, 1861. A later view of the river crossing described by Mitford.','Segundo Eugène Flandin, 1861. Vista posterior da travessia descrita por Mitford.'),commons+'Bagdad.jpg',['baghdad','tigris','bridges','river-transport','arrival','nimrud-steamer','british-residency']],
 hamadan:['Hamadan',t('Eugène Flandin, 1840. Published in Voyage en Perse, 1851. The figures in the foreground are unidentified.','Eugène Flandin, 1840. Publicada em Voyage en Perse, 1851. As figuras em primeiro plano não foram identificadas.'),commons+'Hamadan_2_by_Eug%C3%A8ne_Flandin.jpg',['hamadan','shavarin','farewell','persia']],
 tigris:[t('The Tigris and Euphrates','O Tigre e o Eufrates'),t('Map from Layard, volume II, 1887. Follow the river from Mosul toward Baghdad.','Mapa de Layard, volume II, 1887. Siga o rio de Mossul até Bagdá.'),source('layard',2),['tigris','euphrates','mosul','baghdad','nimrud','arrival']],
 layard:[books.layard.name,t('After George Frederic Watts, 1848.','Segundo George Frederic Watts, 1848.'),commons+'Austen_Henry_Layard_Portrait_1848.jpg',['layard']],
 mitford:[books.mitford.name,t('Frontispiece, Mitford, volume I. Portrait dated 1883.','Frontispício de Mitford, volume I. Retrato datado de 1883.'),source('mitford',1),['mitford']]
};
const explanations={
 'nimrud':t('Layard writes “Nimroud”. Read his plan for an excavation alongside Mitford’s account of the mound.','Layard escreve “Nimroud”. Compare o plano de escavação com a descrição do monte por Mitford.'),
 'nimrud-steamer':t('The British flag marks a vessel moored by the Residency. Mitford mentions it again with the steamer Euphrates.','A bandeira britânica identifica um vapor junto à Residência. Mitford volta a mencioná-lo ao lado do vapor Euphrates.'),
 shavarin:t('Layard writes “Shaverin”, Mitford “Shavarin”. The date and the meeting connect the two accounts. The precise spot remains uncertain.','Layard escreve “Shaverin” e Mitford, “Shavarin”. A data e o encontro aproximam os relatos. O ponto exato permanece incerto.'),
 sabians:t('Layard calls his acquaintance at Hawizah a goldsmith. Read his account alongside the words he attributes to priests and correspondents. These historical labels vary even within one volume.','Em Hawizah, Layard conhece um ourives. Compare o que observa com as falas que atribui a sacerdotes e correspondentes. As designações históricas variam até dentro do mesmo volume.'),
 baghdad:t('Read from the raft or from the shore. Mitford describes the landing in detail. Layard points his reader to Mitford.','Acompanhe a chegada da jangada ou da margem. Mitford descreve o desembarque em detalhe. Layard remete o leitor a Mitford.')
};
const related={nimrud:['nimrud-steamer','nineveh','archaeology'],'nimrud-steamer':['nimrud','river-transport'],baghdad:['arrival','british-residency','tigris','nimrud-steamer'],shavarin:['farewell','hamadan'],hamadan:['shavarin','farewell'],sabians:['shuster','hawizah','baptism'],arrival:['baghdad','tigris','nimrud','nimrud-steamer'],farewell:['shavarin','hamadan','bushire']};
const cache=new Map();
function get(name){
 if(!cache.has(name)) cache.set(name,fetch(root+'data/'+name+'.json?v=5').then(r=>{if(!r.ok) throw Error(name);return r.json()}).catch(e=>{cache.delete(name);throw e}));
 return cache.get(name);
}
let chapters,records,terms,keys,serial=0,tracking=null;
const idMap=new Map(),byRecord=[];
const vol=n=>t('Vol. ','Vol. ')+(n===1?'I':'II'),page=p=>p.length?(p[0]===p[1]?'p. '+p[0]:'pp. '+p.join('–')):'';
const link=i=>'#read/'+chapters[records[i][0]].book+'/'+records[i][1];
const label=i=>{let [c,,kind,p]=records[i],h=chapters[c];return [books[h.book].short,vol(h.vol),h.name[pt],page(p),kind==='tn'?t('Translator’s note','Nota do tradutor'):kind==='n'?t('Author’s note','Nota do autor'):''].filter(Boolean).join(' · ')};
const site='The Historical Travel Archive';
const namePage=s=>{document.title=s+' · '+site};
function stash(key,val){try{if(val===undefined)return localStorage.getItem('hta-'+key);localStorage.setItem('hta-'+key,val)}catch{}}
const action=(href,s,cls='')=>'<a class="'+cls+'" href="'+esc(href)+'">'+s+'</a>';
const button=(href,s)=>action(href,s+' <span>→</span>','primary');
const crumb=(href,label)=>action(href,'← &nbsp;'+label,'back');
const chips=arr=>'<div class="chips">'+arr.filter(k=>terms[k]).map(k=>action('#entry/'+k,terms[k].name[pt])).join('')+'</div>';
const copyBtn=(s,href)=>'<button class="copy" data-copy="'+esc(s)+'" data-link="'+esc(href)+'">'+t('Copy citation','Copiar citação')+'</button>';
const eyebrow=s=>'<div class="eyebrow">'+s+'</div>';
const img=(id,alt='')=>'<img src="'+root+'assets/'+id+'.jpg" alt="'+esc(alt)+'" loading="lazy">';
const section=(title,body,pre='')=>'<div class="wrap section">'+pre+'<h1>'+title+'</h1>'+body+'</div>';
const searchBox=(s='')=>'<form class="searchbox" role="search"><input name="q" type="search" maxlength="140" aria-label="'+t('Search books and index','Pesquisar nas obras e no índice')+'" placeholder="'+t('Search books and index','Pesquisar nas obras e no índice')+'" value="'+esc(s)+'" required><button>'+t('Search','Pesquisar')+'</button></form>';
const episodeCards=()=>'<div class="two">'+episodes.map(([url,id,title,date,image],i)=>action(url+'.html',img(image)+'<div>'+eyebrow('0'+(i+1)+' &nbsp; · &nbsp; '+date)+'<h3>'+title+' →</h3></div>','scene')).join('')+'</div>';
const portrait=b=>'<div class="face '+b+'"><div class="portrait">'+img(b)+'</div><div>'+eyebrow(books[b].year+' &nbsp; · &nbsp; '+t('Two volumes','Dois volumes'))+'<strong>'+books[b].name+'</strong></div></div>';
function resume(b){
 const current=stash(b),i=idMap.get(b+'/'+current);
 return i!==undefined?action(link(i),t('Resume','Continuar')+' · '+vol(chapters[records[i][0]].vol)+' '+page(records[i][3]),'resume'):'';
}
function home(){
 namePage(t('Library','Biblioteca'));
 return '<div class="vista"><div class="vista-art"></div><div class="wrap">'+eyebrow(t('Travel writing &nbsp; / &nbsp; 19th century','Literatura de viagem &nbsp; / &nbsp; Século XIX'))+'<h1>'+t('Two travellers, <em>one road</em>','Dois viajantes, <em>uma estrada</em>')+'</h1><p>'+t('Layard and Mitford travelled together as far as Persia. Read both accounts in English and Portuguese.','Layard e Mitford viajaram juntos até a Pérsia. Leia os dois relatos em inglês e português.')+'</p>'+searchBox()+action('#image/hamadan','Hamadan · E. Flandin, 1840','credit')+'</div></div>'+
 '<div class="wrap home"><div class="headrow"><h2>'+t('The library','Biblioteca')+'</h2>'+action('#index',t('Browse the index','Explorar o índice')+' →')+'</div><div class="two">'+
 Object.entries(books).map(([b,o])=>'<article class="work">'+portrait(b)+'<h3>'+action('#book/'+b,o.titles[pt])+'</h3><div class="actions">'+button('#book/'+b,t('Open book','Abrir obra'))+(resume(b)||action(link(chapters[b+'-v1-c0'+(b==='layard'?1:0)].start),t('Start reading','Começar a ler')))+'</div></article>').join('')+
 '</div><div class="headrow"><h2>'+t('Shared journeys','Viagens em comum')+'</h2>'+action('#episodes',t('Episodes','Episódios')+' →')+'</div>'+episodeCards()+'</div>';
}
function book(b){
 let o=books[b];namePage(o.titles[pt]);
 let rows=Object.entries(chapters).filter(([,h])=>h.book===b);
 const toc=[1,2].map(v=>'<div class="volume"><div class="headrow"><h2>'+t('Volume ','Volume ')+(v===1?'I':'II')+'</h2>'+action(source(b,v),t('Original edition','Edição original')+' ↗')+'</div>'+
 '<form data-volume="'+b+'-'+v+'" class="jump"><label>'+t('Printed page','Página impressa')+' <input name="page" required maxlength="5" size="5" placeholder="1"></label><button>'+t('Go','Ir')+' →</button></form>'+
 rows.filter(([,h])=>h.vol===v).map(([k,h])=>action(link(h.start),'<span>'+h.name[pt]+(k.endsWith('pref')?' · PT':'')+(h.preview.length?'<small>'+esc(text(h.preview[pt]))+'</small>':'')+'</span><small>'+page(h.pages)+'</small>','toc')).join('')+'</div>').join('');
 return '<div class="wrap section">'+crumb('#library',t('Library','Biblioteca'))+portrait(b)+'<h1>'+o.titles[pt]+'</h1><p class="metadata">'+(pt?'<i>'+o.titles[0]+'</i>. ':'')+o.pub+', '+o.year+'.</p><p class="lead">'+o.intro+'</p><p class="metadata">'+t('Portuguese translation','Tradução')+(b==='mitford'?t(' and translator’s notes',' e notas do tradutor'):'')+' · '+translator+'</p>'+
 '<div class="actions">'+button(link(rows.find(([,h])=>h.pages.length)[1].start),t('Start reading','Começar a ler'))+resume(b)+action('#index/all/'+b,t('Book index','Índice da obra'))+'</div>'+
 '<div class="two tocgrid">'+toc+'</div><div class="edition"><h3>'+t('About this edition','Sobre esta edição')+'</h3><p>'+
 (b==='layard'?t('Chapters I–XX, their summaries, author’s notes and the appendix are transcribed. The original alphabetical index and the complete plates remain in the printed edition.','Foram transcritos os capítulos I–XX, seus sumários, as notas do autor e o apêndice. O índice alfabético original e o conjunto de pranchas permanecem na edição impressa.')+' '+action(source(b,2,497),t('Printed index ↗','Índice impresso ↗')):t('Includes the introduction, 17 chapters, author’s notes and, in Portuguese, the translator’s preface and notes. Mitford dedicated the work to his mother. The dedication, errata and complete plates can be consulted in the original.','Inclui a introdução, 17 capítulos, notas do autor e, em português, prefácio e notas do tradutor. Mitford dedicou a obra à mãe. A dedicatória, a errata e o conjunto de pranchas podem ser consultados no original.'))+'</p><p>'+method()+'</p></div><h2>'+t('Compare accounts','Comparar relatos')+'</h2>'+episodeCards()+'</div>';
}
const method=()=>t('Working transcription. Page ranges refer to groups of paragraphs in the original edition. Text recognition and the alignment of translations may contain errors. Check quotations against the original.','Transcrição em revisão. Os intervalos de páginas correspondem a grupos de parágrafos na edição original. Pode haver erros de reconhecimento do texto e de alinhamento da tradução. Confira as citações no original.');

const inBook=(i,b)=>!b||b==='all'||chapters[records[i][0]].book===b;
const matches=(s,k)=>!s||[...terms[k].name,...terms[k].alias].some(a=>fold(a).includes(fold(s)));
function indexPage(cat='all',b='all',q=''){
 namePage(t('Index','Índice'));
 return section(t('Shared index','Índice geral'),'<p class="desc">'+t('Selected names and subjects across both books. Counts include notes and matches in either language. Spelling matches are a starting point for reading in context.','Seleção de nomes e temas nas duas obras. A contagem inclui notas e ocorrências em qualquer idioma. Consulte o contexto para confirmar a identificação.')+'</p>'+
 '<div class="filters"><input id="filter" type="search" placeholder="'+t('Filter by name or spelling','Filtrar por nome ou grafia')+'" aria-label="'+t('Filter','Filtrar')+'" value="'+esc(q)+'">'+bookSelect(b)+'</div>'+
 '<div class="pills">'+Object.entries({all:t('All','Tudo'),...cats}).map(([id,n])=>action('#index/'+id+'/'+b,n,id===cat?'on':'')).join('')+'</div><div id="entries">'+entries(cat,b,q)+'</div>');
}
const bookSelect=b=>'<select aria-label="'+t('Work','Obra')+'" id="bybook">'+Object.entries({all:t('Both books','Ambas as obras'),layard:'Layard',mitford:'Mitford'}).map(([id,n])=>'<option value="'+id+'"'+(id===b?' selected':'')+'>'+n+'</option>').join('')+'</select>';
function entries(cat,b,q){
 const found=keys.filter(k=>(cat==='all'||terms[k].cat===cat)&&matches(q,k)&&terms[k].hits.some(i=>inBook(i,b)));
 return eyebrow(found.length+(found.length===1?t(' entry',' verbete'):t(' entries',' verbetes')))+'<div class="directory">'+found.map(k=>action('#entry/'+k+'/'+b,'<span>'+terms[k].name[pt]+'</span><small>'+terms[k].hits.filter(i=>inBook(i,b)).length+'</small>')).join('')+'</div>'+(!found.length?button('#search/'+encodeURIComponent(q),t('Search in the books','Pesquisar nas obras')):'');
}
function images(ids){
 return '<div class="gallery">'+ids.map(id=>action('#image/'+id,img(id)+'<div>'+gallery[id][0]+' ↗</div>')).join('')+'</div>';
}
function imagePage(id){
 const [name,caption,url,refs]=gallery[id];
 namePage(name);
 return section(name,'<p class="desc">'+caption+' '+action(url,t('Source ↗','Fonte ↗'))+'</p><div class="actions">'+copyBtn(name+'. '+caption+' '+url,'#image/'+id)+(books[id]?action('#book/'+id,t('Read the book','Ler a obra')):action(id==='hamadan'?'hamadan.html':'baghdad.html'+(id==='tigris'?'#map':''),t('View in episode','Ver no episódio')))+'</div>'+chips(refs)+action(root+'assets/'+id+'.jpg',img(id,name),'fullimage'),crumb('#art',t('Illustrations','Ilustrações')));
}
function excerpt(s,ws){
 s=text(s).replace(/\s+/g,' ');
 let p=fold(s), pos=Math.min(...ws.map(w=>p.indexOf(fold(w))).filter(v=>v>=0));
 let start=isFinite(pos)?Math.max(0,pos-85):0,end=start+230;
 const sub=s.slice(start,end),tokens=ws.filter(Boolean).map(x=>fold(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
 let out='',j=0;
 if(tokens.length)for(const m of fold(sub).matchAll(new RegExp(tokens.join('|'),'gu'))){
  out+=esc(sub.slice(j,m.index))+'<mark>'+esc(sub.slice(m.index,m.index+m[0].length))+'</mark>';j=m.index+m[0].length;
 }
 return (start?'…':'')+out+esc(sub.slice(j))+(end<s.length?'…':'');
}
async function results(hits,base,b,p,ws){
 const list=hits.filter(i=>inBook(i,b)),last=Math.max(1,Math.ceil(list.length/10));
 p=Math.min(last,Math.max(1,parseInt(p,10)||1));
 const rows=await Promise.all(list.slice(10*(p-1),10*p).map(async i=>{
  const [c,id]=records[i],row=(await get(c))[id];
  return action(link(i),'<strong>'+label(i)+'</strong><span>'+excerpt(row[pt]||row[1],ws)+'</span>','hit');
 }));
 const go=n=>base+'/'+b+'/'+n;
 return '<div class="headrow">'+eyebrow(list.length+(list.length===1?t(' passage',' trecho'):t(' passages',' trechos')))+bookSelect(b)+'</div>'+rows.join('')+(last===1?'':'<div class="pager">'+(p>1?action(go(p-1),'← '+t('Previous','Anterior')):'<span></span>')+'<span>'+p+' / '+last+'</span>'+(p<last?action(go(p+1),t('Next','Próxima')+' →'):'<span></span>')+'</div>');
}
async function entry(k,b='all',p){
 const obj=terms[k],name=obj.name[pt],ep=episodes.find(e=>e[1]===k||e[0]===k||k==='shavarin'&&e[0]==='hamadan');
 const art=Object.keys(gallery).filter(id=>gallery[id][3].includes(k));
 namePage(name);
 const top=crumb('#index/'+obj.cat+'/'+b,t('Index','Índice')+' / '+cats[obj.cat]);
 let intro=(explanations[k]?'<p class="lead">'+explanations[k]+'</p>':'')+chips(related[k]||[])+
 '<div class="actions">'+(ep?button(ep[0]+'.html',ep[2]):'')+(books[k]?button('#book/'+k,t('Read book','Ler obra')):'')+copyBtn(name+' · '+cats[obj.cat],'#entry/'+k)+'</div>';
 return section(name,intro+images(art)+await results(obj.hits,'#entry/'+k,b,p,obj.alias),top);
}
async function search(s='',b='all',p){
 const title=t('Search','Pesquisa');namePage(title);
 const ws=fold(s).match(/[\p{L}\p{N}]+/gu)||[];
 let body=searchBox(s)+'<p class="desc">'+t('Find passages containing all the words in the selected language. Accents are optional.','Encontre trechos que contenham todas as palavras no idioma selecionado. Acentos são opcionais.')+'</p>';
 if(ws.length){
  const index=await get(pt?'words-pt':'words-en');
  let lists=ws.map(w=>Object.hasOwn(index,w)?index[w]:[]).sort((a,b)=>a.length-b.length);
  let hits=lists.shift();
  for(const arr of lists){const set=new Set(arr);hits=hits.filter(i=>set.has(i))}
  const suggestions=keys.filter(k=>matches(s,k)).slice(0,12);
  if(suggestions.length)body+='<h3>'+t('In the index','No índice')+'</h3>'+chips(suggestions);
  body+=await results(hits,'#search/'+encodeURIComponent(s),b,p,ws);
  if(!hits.length)body+='<p>'+t('Try another spelling or follow an index entry.','Experimente outra grafia ou siga um verbete do índice.')+'</p>';
 } else body+=chips(['shavarin','nimrud','nimrud-steamer','sabians','baghdad']);
 return section(title,body);
}
function inline(s,b){
 return esc(s).replace(/\[([^\n]+?)\]\{lang=([a-z]+)\}/g,'<span lang="$2">$1</span>').replace(/\*([^*\n]+)\*/g,'<i>$1</i>').replace(/\[\^([\w-]+)\]/g,(_,id)=>{
  let i=idMap.get(b+'/'+id);
  return '<sup>'+action(link(i),(records[i][2]==='tn'?'NT ':'')+Number(id.match(/\d+$/)[0]),'fn')+'</sup>';
 });
}
function format(s,b){
 return s.split(/\n\s*\n/).map(block=>{
  if(/^\s*\|/.test(block))return '<div class="table"><table>'+block.trim().split('\n').filter(x=>!/^\|\s*:?-+/.test(x)).map((row,j)=>'<tr>'+row.split('|').slice(1,-1).map(cell=>j?'<td>'+inline(cell,b)+'</td>':'<th>'+inline(cell,b)+'</th>').join('')+'</tr>').join('')+'</table></div>';
  return '<p'+(block.startsWith('> ')?' class="quote"':'')+'>'+inline(block.replace(/^> /gm,''),b).replaceAll('\n','<br>')+'</p>';
 }).join('');
}
function languages(hash){$$('.langbar a,.swap').forEach(a=>a.hash=hash)}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('a');
 if(tracking&&a&&!a.hash.startsWith('#read/')&&!a.classList.contains('swap')&&!a.closest('.langbar')&&!ev.metaKey&&!ev.ctrlKey&&a.hash!==location.hash){
  const prev='#read/'+tracking.b+'/'+tracking.id;
  if(prev!==location.hash)history.replaceState(null,'',prev);
 }
},true);
function track(){
 if(!tracking)return;
 const {items,b}=tracking;
 if(Math.abs(window.scrollY-tracking.top)<2)return;
 tracking.top=window.scrollY;
 let el=items.find(e=>e.getBoundingClientRect().bottom>130)||items.at(-1);
 if(!el)return;
 const id=el.id;
 if(tracking.id===id)return;
 tracking.id=id;
 languages('#read/'+b+'/'+id);
 if(!id.includes('-nt')&&!id.endsWith('tradutor'))stash(b,id);
}
let settle;
window.addEventListener('scroll',()=>{
 clearTimeout(settle);
 if(tracking)settle=setTimeout(track,270);
},{passive:true});
async function reader(b,id){
 const target=idMap.get(b+'/'+id),c=records[target][0],h=chapters[c],o=books[b],data=await get(c),title=h.name[pt];
 namePage(o.short+' · '+vol(h.vol)+' · '+title);
 let cs=Object.keys(chapters).filter(k=>chapters[k].book===b),n=cs.indexOf(c);
 let back={},items=[],subjectCounts={};
 const options=cs.map(k=>'<option value="'+link(chapters[k].start)+'"'+(k===c?' selected':'')+'>'+vol(chapters[k].vol)+' · '+chapters[k].name[pt]+'</option>').join('');
 for(let i=h.start;i<h.end;i++){
  const [,rid,kind]=records[i];
  if(kind==='n'||kind==='tn')continue;
  items.push(i);
  let notes=new Set();
  for(const m of data[rid][1].matchAll(/\[\^([\w-]+)\]/g))notes.add(idMap.get(b+'/'+m[1]));
  for(let j of notes){back[j]=i;items.push(j)}
 }
 const row=i=>{
  const [,rid,kind,pg]=records[i],pair=data[rid],note=['n','tn'].includes(kind);
  const heading=kind==='tn'?t('Translator’s note','Nota do tradutor'):t('Author’s note','Nota do autor');
  const arts=byRecord[i],e=episodes.find(x=>arts.includes(x[1]));
  arts.forEach(k=>subjectCounts[k]=(subjectCounts[k]||0)+1);
  let textHTML=pair.map((s,j)=>s?'<div lang="'+(j?'pt-BR':'en')+'" class="column '+(pt===j||!pair[0]?'active':'')+'">'+format(s,b)+'</div>':'').join('');
  const foreign=!pt&&kind==='tn';
  if(foreign)textHTML='<details class="translated"'+(target===i?' open':'')+'><summary>Português · '+translator+'</summary>'+textHTML+'</details>';
  const citation=o.name+'. '+o.titles[0]+'. '+o.pub+', '+o.year+'. '+label(i)+' ['+rid+']'+(pt||!pair[0]?' · Trad. '+translator:'');
  return '<article class="pass '+kind+(target===i?' selected':'')+'" id="'+rid+'">'+
   '<div class="loc">'+action(link(i),(page(pg)||'PT')+' &nbsp; § '+(note?heading+' ':'')+Number(rid.match(/\d+$/)?.[0]||1))+
   (note?action(link(back[i]),'↩ '+t('Return to text','Voltar ao texto')):'')+
   (e?action(e[0]+'.html',e[2]+' →','episode-link'):'')+
   '<details><summary>'+t('Links','Ligações')+' · '+arts.length+'</summary><div>'+chips(arts)+'<div class="actions">'+copyBtn(citation,link(i))+(pg.length?action(source(b,h.vol,pg[0]),t('Original ↗','Original ↗')):'')+'</div></div></details></div>'+
   (!pt&&kind==='pref'?'<small>Português · '+translator+'</small>':'')+'<div class="pairtext">'+textHTML+'</div></article>';
 };
 const html=items.map(row).join('');
 const move=val=>cs[val]?action(link(chapters[cs[val]].start),(val<n?'← ':'')+vol(chapters[cs[val]].vol)+' · '+chapters[cs[val]].name[pt]+(val>n?' →':'')):action('#book/'+b,t('Contents','Sumário'));
 return '<div class="readbar"><div class="wrap">'+action('#book/'+b,'← '+o.short)+'<select id="chap" aria-label="'+t('Chapter','Capítulo')+'">'+options+'</select><a class="swap" href="'+(pt?'../':'pt/')+'index.html" hreflang="'+(pt?'en':'pt-BR')+'" title="'+(pt?'English':'Português')+'">'+t('PT','EN')+'</a><button id="parallel" aria-pressed="'+(stash('parallel')==='1')+'">'+t('Side by side','Lado a lado')+'</button><button data-size="-1" aria-label="'+t('Smaller text','Diminuir texto')+'">A−</button><button data-size="1" aria-label="'+t('Larger text','Aumentar texto')+'">A+</button></div></div>'+
 '<div class="wrap section reader '+(stash('parallel')==='1'?'dual':'')+'"><div class="titleblock">'+eyebrow(o.name+' · '+vol(h.vol))+'<h1>'+title+'</h1><p class="metadata">'+o.titles[pt]+' · '+o.year+'<br>'+t('Portuguese translation','Tradução')+' · '+translator+'</p>'+
 '<details class="topics"><summary>'+t('Chapter index','Índice do capítulo')+'</summary>'+chips(Object.keys(subjectCounts).sort((a,b)=>subjectCounts[b]-subjectCounts[a]))+'</details></div>'+
 html+'<div class="pager">'+move(n-1)+move(n+1)+'</div><p class="desc">'+method()+'</p></div>';
}

function decode(v){try{return decodeURIComponent(v)}catch{return ''}}
function parts(){return location.hash.slice(1).split('/').map(decode)}
function font(scale=0){
 const size=Math.max(16,Math.min(30,(Number(stash('font'))||20)+scale));
 main.style.setProperty('--body-size',size+'px');stash('font',size);
}
async function render(){
 const [r,a,b,c]=parts();
 if(r==='main'){main.focus();return}
 if(/^(compare|map|notes|timeline|sources|p307|p308|reader|layard|mitford|accounts|arrival|omission|nimrud|dig|shrine|hearsay|bridge|landing)$/.test(r)){location.replace('baghdad.html'+location.hash);return}
 const job=++serial;
 tracking=null;
 languages(location.hash);
 let active=({book:'library',read:'library',entry:'index',image:'art'})[r]||r||'library';
 for(const el of $$('nav a'))if(el.dataset.nav===active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
 main.setAttribute('aria-busy','true');
 let body,read=false;
 try{
  if(!terms){
   const data=await get('catalog');
   if(job!==serial)return;
   ({chapters,terms,records}=data);
   keys=Object.keys(terms).sort((x,y)=>terms[x].name[pt].localeCompare(terms[y].name[pt],pt?'pt-BR':'en'));
   records.forEach(([k,id],i)=>{idMap.set(chapters[k].book+'/'+id,i);byRecord[i]=[]});
   keys.forEach(k=>terms[k].hits.forEach(i=>byRecord[i].push(k)));
  }
  const scope=['layard','mitford'].includes(b)?b:'all';
  if(!r||r==='library')body=home();
  else if(r==='book'&&Object.hasOwn(books,a))body=book(a);
  else if(r==='read'&&idMap.has(a+'/'+b)){body=await reader(a,b);read=true}
  else if(r==='index')body=indexPage(Object.hasOwn(cats,a)?a:'all',scope,c);
  else if(r==='entry'&&Object.hasOwn(terms,a))body=await entry(a,scope,c);
  else if(r==='search')body=await search(a,scope,c);
  else if(r==='art'){
   let title=t('Illustrations','Ilustrações');namePage(title);body=section(title,'<p class="desc">'+t('Selected portraits, city views and a map. Open an image for its source and related passages.','Seleção de retratos, vistas urbanas e um mapa. Abra uma imagem para consultar a fonte e os trechos relacionados.')+'</p>'+images(Object.keys(gallery)));
  }else if(r==='image'&&Object.hasOwn(gallery,a))body=imagePage(a);
  else if(r==='episodes'){
   let title=t('Episodes','Episódios');namePage(title);body=section(title,'<p class="desc">'+t('One event, two accounts. Compare the texts, editorial notes, maps and timelines.','Um acontecimento, dois relatos. Compare os textos, as notas editoriais, os mapas e as linhas do tempo.')+'</p>'+episodeCards()+chips(['arrival','farewell']));
  }else body=section(t('Page not found','Página não encontrada'),button('#library',t('Library','Biblioteca')));
 }catch(e){
  console.error(e);read=false;
  body=section(t('Could not open this page','Não foi possível abrir esta página'),'<button id="retry">'+t('Try again','Tentar de novo')+'</button>');
 }
 if(job!==serial)return;
 document.body.classList.toggle('reading',read);
 main.innerHTML=body;
 main.removeAttribute('aria-busy');main.focus({preventScroll:true});
 window.scrollTo(0,0);
 if(r==='search'&&!a)$('.searchbox input')?.focus({preventScroll:true});
 if(read){
  font();
  const destination=document.getElementById(b);
  function place(){
   if(job!==serial)return;
   if(destination!==$('.pass'))destination.scrollIntoView({block:'start'});
   tracking={items:$$('.pass'),b:a,id:b,top:window.scrollY};
   clearTimeout(settle);
   languages(location.hash);
   if(!b.includes('-nt')&&!b.endsWith('tradutor'))stash(a,b);
  }
  place();document.fonts.ready.then(place);
 }
}
main.addEventListener('submit',e=>{
 e.preventDefault();
 const form=e.target,values=new FormData(form);
 if(form.classList.contains('searchbox')){
  let q=values.get('q').trim();if(q)location.hash='#search/'+encodeURIComponent(q);return;
 }
 let [b,v]=form.dataset.volume.split('-'),p=values.get('page').toLowerCase().trim();
 p=({vii:7,viii:8,ix:9})[p]||Number(p);
 const roman=/^(vii|viii|ix)$/i.test(values.get('page').trim());
 const num=x=>({'vii':7,'viii':8,'ix':9,'65 [bis]':66})[x]||x;
 const i=records.findIndex(([c,,kind,pg])=>chapters[c].book===b&&chapters[c].vol===+v&&pg.length&&(roman===(c==='mitford-v1-c00'))&&num(pg[0])<=p&&num(pg[1])>=p);
 if(i<0){flash(t('Page outside this volume’s transcription.','Página fora da transcrição deste volume.'));return}
 location.hash=link(i);
});
main.addEventListener('input',e=>{
 if(e.target.id==='filter'){
  const cat=parts()[1]||'all',b=$('#bybook').value,q=e.target.value;
  $('#entries').innerHTML=entries(cat,b,q);
  history.replaceState(null,'','#index/'+encodeURIComponent(cat)+'/'+b+'/'+encodeURIComponent(q));
  languages(location.hash);
 }
});
main.addEventListener('change',e=>{
 if(e.target.id==='chap')location.hash=e.target.value;
 if(e.target.id==='bybook'){
  let [r,a]=parts();
  location.hash='#'+r+'/'+encodeURIComponent(a||'all')+'/'+e.target.value+(r==='index'?'/'+encodeURIComponent($('#filter').value):'');
 }
});
let timer;
function flash(s){$('#flash').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#flash').textContent='',3400)}
main.addEventListener('click',async e=>{
 const el=e.target.closest('button,a');if(!el)return;
 if(el.id==='retry'){render();return}
 if(el.hasAttribute('data-copy')){
  const quote=el.dataset.copy+'. '+site+' · '+t('Web edition','Edição digital')+' 1.0. '+new URL(el.dataset.link,location.href).href;
  try{await navigator.clipboard.writeText(quote);flash(t('Citation copied','Citação copiada'))}catch{prompt(t('Copy citation','Copiar citação'),quote)}
 }
 if(el.id==='parallel'||el.dataset.size){
  let ref=document.getElementById(tracking.id),y=ref.getBoundingClientRect().top;
  if(el.id==='parallel'){
   let flag=$('.reader').classList.toggle('dual');el.setAttribute('aria-pressed',flag);stash('parallel',flag?'1':'0');
  }else font(Number(el.dataset.size)*2);
  window.scrollBy(0,ref.getBoundingClientRect().top-y);
 }
 if(el.hash&&el.hash===location.hash&&el.hash.startsWith('#read/'))render();
});
window.addEventListener('hashchange',render);
render();
