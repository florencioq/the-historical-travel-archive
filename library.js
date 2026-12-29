'use strict';
const pt=Number(document.documentElement.lang==='pt-BR'),root=pt?'../':'',t=(a,b)=>pt?b:a;
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const main=$('#main'), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
const text=s=>s.replace(/\[\^[^\]]+\]|\{lang=[^}]+\}|\*|^> /gm,'');
const translator='José Florêncio de Queiroz Neto';
const books={
 layard:{start:'v1-c01',journey:true,name:'Austen Henry Layard',short:'Layard',year:1887,pub:'New York, Longmans, Green, and Co.',titles:['Early Adventures in Persia, Susiana, and Babylonia','Primeiras aventuras na Pérsia, Susiana e Babilônia'],
 intro:t('Layard gives the joint journey to Baghdad a single paragraph. His account opens out in the mountains of western Persia, where he lives among the Bakhtiari. In the last chapter he returns to the question that opened his book. How did he first come to excavate at Nineveh?','Layard conta em um parágrafo a viagem em companhia de Mitford até Bagdá. A narrativa se alonga nas montanhas do oeste da Pérsia, onde vive entre os bakhtiaris. No último capítulo, ele retoma a pergunta que abre o livro. Como chegou a escavar em Nínive?')},
 mitford:{start:'v1-c00',journey:true,name:'Edward Ledwich Mitford',short:'Mitford',year:1884,pub:'London, W. H. Allen & Co.',titles:['A Land March from England to Ceylon Forty Years Ago','Uma viagem por terra da Inglaterra ao Ceilão, há quarenta anos'],
 intro:t('Mitford wrote home to his mother as he travelled. His first volume takes the reader from London to Persia, often day by day. The second opens with his farewell to Layard and follows the road through Afghanistan and India to Ceylon.','Mitford escrevia à mãe durante a viagem. O primeiro volume leva o leitor de Londres à Pérsia, muitas vezes dia a dia. O segundo começa com a despedida de Layard e segue pelo Afeganistão e pela Índia até o Ceilão.')},
 nineveh:{start:'v1-c01',portrait:'layard',name:'Austen Henry Layard',short:t('Nineveh','Nínive'),year:1849,pub:t('London, John Murray','Londres, John Murray'),titles:['Nineveh and Its Remains','Nínive e suas ruínas'],
 intro:t('From a raft on the Tigris, Layard sees the mound of Nimroud. He returns to excavate its palaces and follows the winged bulls from the trenches to the river. The second volume turns from the journey to Assyrian art, writing and daily life.','De uma jangada no Tigre, Layard avista o monte de Nimroud. Volta para escavar seus palácios e acompanha os touros alados das trincheiras até o rio. No segundo volume, passa da viagem ao estudo da arte, da escrita e da vida cotidiana dos assírios.'),
 credit:t('','Tradução brasileira de '+translator+', com assistência de IA · Em revisão')}
};
const creditLine=b=>books[b].credit??t('Portuguese translation','Tradução')+((b==='mitford'||b==='layard')?t(' and translator’s notes',' e notas do tradutor'):'')+' · '+translator;
const firstReading=b=>link(chapters[b+'-'+books[b].start].start);
const ninevehSource=(v,scan)=>{
 const id=v===2?'ninevehitsremain02layaiala':scan===471?'ninevehitsremaiv118laya':'ninevehitsremain00laya';
 return 'https://archive.org/details/'+id+(scan?'/page/n'+(scan-1)+'/mode/1up':'');
};
const cats={people:t('People','Pessoas'),places:t('Places','Lugares'),communities:t('Peoples & communities','Povos e comunidades'),belief:t('Religion & belief','Religião e crenças'),events:t('Events','Acontecimentos'),subjects:t('Ideas & subjects','Ideias e temas')};
const episodes=[
 ['baghdad','arrival',t('Arrival in Baghdad','Chegada a Bagdá'),t('2 May 1840','2 de maio de 1840'),'bridge'],
 ['hamadan','farewell',t('Farewell near Hamadan','Despedida perto de Hamadan'),t('8 August 1840','8 de agosto de 1840'),'hamadan']
];
const commons='https://commons.wikimedia.org/wiki/File:';
const source=(b,v,p)=>b==='nineveh'?ninevehSource(v,p):b==='layard'?'https://archive.org/details/earlyadventuresi0'+v+'laya'+(p?'/page/'+p+'/mode/2up':''):'https://books.google.com/books?hl=en&id='+(v===1?'U_gHAAAAQAAJ':'xg5FAQAAMAAJ')+(p?'&pg='+(/^\d+$/.test(p)?'PA'+p:p==='65 [bis]'?'PA65':'PR'+({vii:7,viii:8,ix:9})[p]):'');
const gallery={
 bridge:[t('Floating bridge, Baghdad','Ponte flutuante, Bagdá'),t('After Eugène Flandin, 1861. A later view of the river crossing described by Mitford.','Segundo Eugène Flandin, 1861. Vista posterior da travessia descrita por Mitford.'),commons+'Bagdad.jpg',['baghdad','tigris','bridges','river-transport','arrival','nimrud-steamer','british-residency']],
 hamadan:['Hamadan',t('Eugène Flandin, 1840. Published in Voyage en Perse, 1851. The figures in the foreground are unidentified.','Eugène Flandin, 1840. Publicada em Voyage en Perse, 1851. As figuras em primeiro plano não foram identificadas.'),commons+'Hamadan_2_by_Eug%C3%A8ne_Flandin.jpg',['hamadan','shavarin','farewell','persia']],
 layard:[books.layard.name,t('After George Frederic Watts, 1848.','Segundo George Frederic Watts, 1848.'),commons+'Austen_Henry_Layard_Portrait_1848.jpg',['layard']],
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
 if(!cache.has(name)) cache.set(name,fetch(root+'data/'+name+'.json?v=27').then(r=>{if(!r.ok) throw Error(name);return r.json()}).catch(e=>{cache.delete(name);throw e}));
 return cache.get(name);
}
let chapters,records,terms,keys,places,serial=0,tracking=null;
let annotations={sources:{},notes:{},calls:{},merged:{}};
const idMap=new Map(),byRecord=[];
const vol=n=>t('Vol. ','Vol. ')+(n===1?'I':'II'),page=p=>p.length?(p[0]===p[1]?'p. '+p[0]:'pp. '+p.join('–')):'';
const link=i=>'#read/'+chapters[records[i][0]].book+'/'+records[i][1];
const recordKey=i=>chapters[records[i][0]].book+'/'+records[i][1];
// Some notes serve only Portuguese readers. English pages leave them out unless linked directly.
const onlyPortuguese=i=>!pt&&records[i][2]==='tn'&&!annotations.notes[recordKey(i)];
function loadNotes(data,rows){
 annotations=data;places=rows;
 for(const k of keys){
  terms[k].hits=terms[k].hits.filter(i=>!onlyPortuguese(i));
  if(!terms[k].hits.length)delete terms[k];
 }
 keys=keys.filter(k=>terms[k]);
}
const noteHeadings={n:t('Author’s note','Nota do autor'),tn:t('Translator’s note','Nota do tradutor'),ne:t('Editor’s note','Nota do editor')};
const label=i=>{let [c,,kind,p]=records[i],h=chapters[c];return [books[h.book].short,vol(h.vol),h.name[pt],page(p),noteHeadings[kind]||''].filter(Boolean).join(' · ')};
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
const searchBox=(s='')=>'<form class="searchbox" role="search"><input name="q" type="search" maxlength="140" aria-label="'+t('Search books and index','Pesquisar nas obras e no índice')+'" placeholder="'+t('Books and index','Obras e índice')+'" value="'+esc(s)+'" required><button>'+t('Search','Pesquisar')+'</button></form>';
const episodeCards=()=>'<div class="two">'+episodes.map(([url,id,title,date,image],i)=>action(url+'.html',img(image)+'<div>'+eyebrow('0'+(i+1)+' &nbsp; · &nbsp; '+date)+'<h3>'+title+' →</h3></div>','scene')).join('')+'</div>';
const portrait=b=>'<div class="face '+b+'"><div class="portrait">'+img(books[b].portrait||b)+'</div><div>'+eyebrow(books[b].year+' &nbsp; · &nbsp; '+t('Two volumes','Dois volumes'))+'<strong>'+books[b].name+'</strong></div></div>';
function resume(b){
 const current=stash(b),i=idMap.get(b+'/'+current);
 return i!==undefined?action(link(i),t('Resume','Continuar')+' · '+vol(chapters[records[i][0]].vol)+' '+page(records[i][3]),'resume'):'';
}
function home(){
 namePage(t('Library','Biblioteca'));
 return '<div class="vista"><div class="vista-art"></div><div class="wrap">'+eyebrow(t('Original texts &amp; translations','Textos originais e traduções'))+'<h1>'+t('A library of <em>travel writing</em>','Biblioteca <em>de viagens</em>')+'</h1><p>'+t('Read travel accounts in English and Portuguese. Trace the routes on historical maps and see the places travellers visited in prints from the period.','Leia relatos de viagem em português e inglês. Siga as rotas em mapas históricos e veja os lugares visitados em gravuras da época.')+'</p>'+searchBox()+action('#image/hamadan','Hamadan · E. Flandin, 1840','credit')+'</div></div>'+
 '<div class="wrap home"><div class="headrow"><h2>'+t('Books','Obras')+'</h2>'+action('#index',t('Browse the index','Explorar o índice')+' →')+'</div><div class="two works">'+
 Object.entries(books).map(([b,o])=>'<article class="work">'+portrait(b)+'<h3>'+action('#book/'+b,o.titles[pt])+'</h3>'+(o.credit?'<small>'+o.credit+'</small>':'')+'<div class="actions">'+button('#book/'+b,t('Open book','Abrir obra'))+(resume(b)||action(firstReading(b),t('Start reading','Começar a ler')))+'</div></article>').join('')+
 '</div>'+routeIntro()+'<div class="headrow"><h2>'+t('Selected episodes','Episódios em destaque')+'</h2>'+action('#episodes',t('Episodes','Episódios')+' →')+'</div>'+episodeCards()+
 '<div class="headrow"><h2>'+artTitle+'</h2>'+action('#art',t('Browse all','Ver todas')+' →')+'</div>'+images(['kala-tul','tigris','lystra'])+'</div>';
}
function book(b){
 let o=books[b];namePage(o.titles[pt]);
 const credit=creditLine(b);
 let rows=Object.entries(chapters).filter(([,h])=>h.book===b);
 const toc=[1,2].map(v=>'<div class="volume"><div class="headrow"><h2>'+t('Volume ','Volume ')+(v===1?'I':'II')+'</h2>'+action(source(b,v),t('Original edition','Edição original')+' ↗')+'</div>'+
 action(artVolume(b,v),(b==='mitford'?t('Illustrations','Ilustrações'):artTitle)+' · '+inVolume(b,v).length+' →','artlink')+
 (o.journey?action(journeyURL(journeyKey(b,v)),journeyTitle+' →','artlink route-volume'):'')+
 '<form data-volume="'+b+'-'+v+'" class="jump"><label>'+t('Printed page','Página impressa')+' <input name="page" required maxlength="5" size="5" placeholder="1"></label><button>'+t('Go','Ir')+' →</button></form>'+
 rows.filter(([,h])=>h.vol===v).map(([k,h])=>action(link(h.start),'<span>'+h.name[pt]+(k.endsWith('pref')?' · PT':'')+(h.preview.length?'<small>'+esc(text(h.preview[pt]))+'</small>':'')+'</span><small>'+page(h.pages)+'</small>','toc')).join('')+'</div>').join('');
 return '<div class="wrap section">'+crumb('#library',t('Library','Biblioteca'))+portrait(b)+'<h1>'+o.titles[pt]+'</h1><p class="metadata">'+(pt?'<i>'+o.titles[0]+'</i>. ':'')+o.pub+', '+o.year+'.</p><p class="lead">'+o.intro+'</p>'+(credit?'<p class="metadata">'+credit+'</p>':'')+
 '<div class="actions">'+button(b==='nineveh'?firstReading(b):link(rows.find(([,h])=>h.pages.length)[1].start),t('Start reading','Começar a ler'))+resume(b)+action('#index/all/'+b,t('Book index','Índice da obra'))+(b==='nineveh'?'':action('#annotations/all/'+b,notesTitle))+'</div>'+
 (b==='mitford'?routeMap():'')+
 '<div class="two tocgrid">'+toc+'</div><div class="edition"><h3>'+t('About this edition','Sobre esta edição')+'</h3><p>'+
 (b==='nineveh'?t('The 1849 edition includes 21 chapters, preliminary material, three appendices and a printed index. Part II restarts the chapter numbering. The gallery includes both leaves of double plates and details for checking inscriptions. The map comes from the third edition held by Smithsonian Libraries.','A edição de 1849 inclui 21 capítulos, textos preliminares, três apêndices e o índice remissivo original. A numeração recomeça na segunda parte. A galeria inclui as duas folhas das pranchas duplas e recortes para conferir inscrições. O mapa vem da terceira edição do acervo da Smithsonian Libraries.'):b==='layard'?t('Chapters I–XX, their summaries, author’s notes and the appendix are transcribed. All seven illustrations and maps are included. The original alphabetical index remains in the printed edition.','Foram transcritos os capítulos I–XX, seus sumários, as notas do autor e o apêndice. Inclui as sete ilustrações e mapas. O índice alfabético original permanece na edição impressa.')+' '+action(source(b,2,497),t('Printed index ↗','Índice impresso ↗')):t('Includes the introduction, 17 chapters, author’s notes, translator’s notes and, in Portuguese, the translator’s preface. Mitford dedicated the work to his mother. Includes 61 historical images. Consult the original for the dedication and errata.','Inclui a introdução, 17 capítulos, notas do autor e, em português, prefácio e notas do tradutor. Mitford dedicou a obra à mãe. Inclui 61 imagens históricas. A dedicatória e a errata podem ser consultadas no original.'))+'</p><p>'+method()+'</p></div>'+(o.journey?'<h2>'+t('Compare accounts','Comparar relatos')+'</h2>'+episodeCards():'<h2>'+t('Explore further','Continue a leitura')+'</h2>'+chips(['nineveh','nimrud','mosul','tigris'])+action('#book/layard',books.layard.titles[pt]+' →'))+'</div>';
}
const method=()=>t('Working transcription. Page ranges refer to groups of paragraphs in the original edition. Text recognition and the alignment of translations may contain errors. Check quotations against the original.','Transcrição em revisão. Os intervalos de páginas correspondem a grupos de parágrafos na edição original. Pode haver erros de reconhecimento do texto e de alinhamento da tradução. Confira as citações no original.');

const inBook=(i,b)=>!b||b==='all'||chapters[records[i][0]].book===b;
const matches=(s,k)=>!s||[...terms[k].name,...terms[k].alias].some(a=>fold(a).includes(fold(s)));
function indexPage(cat='all',b='all',q=''){
 namePage(t('Index','Índice'));
 return section(t('Shared index','Índice geral'),'<p class="desc">'+t('Selected names and subjects across the collection. Counts include notes and matches in either language. Spelling matches are a starting point for reading in context.','Seleção de nomes e temas nas três obras. A contagem inclui notas e ocorrências em qualquer idioma. Consulte o contexto para confirmar a identificação.')+'</p>'+
 '<div class="actions">'+action('#annotations',notesTitle+' →')+action('#annotations/places',placesTitle+' →')+'</div>'+
 '<div class="filters"><input id="filter" type="search" placeholder="'+t('Filter by name or spelling','Filtrar por nome ou grafia')+'" aria-label="'+t('Filter','Filtrar')+'" value="'+esc(q)+'">'+bookSelect(b)+'</div>'+
 '<div class="pills">'+Object.entries({all:t('All','Tudo'),...cats}).map(([id,n])=>action('#index/'+id+'/'+b,n,id===cat?'on':'')).join('')+'</div><div id="entries">'+entries(cat,b,q)+'</div>');
}
const bookSelect=b=>'<select aria-label="'+t('Work','Obra')+'" id="bybook">'+Object.entries({all:t('All books','Todas as obras'),layard:t('Early Adventures','Primeiras aventuras'),mitford:'Mitford',nineveh:books.nineveh.short}).map(([id,n])=>'<option value="'+id+'"'+(id===b?' selected':'')+'>'+n+'</option>').join('')+'</select>';
function entries(cat,b,q){
 const found=keys.filter(k=>(cat==='all'||terms[k].cat===cat)&&matches(q,k)&&terms[k].hits.some(i=>inBook(i,b)));
 return eyebrow(found.length+(found.length===1?t(' entry',' verbete'):t(' entries',' verbetes')))+'<div class="directory">'+found.map(k=>action('#entry/'+k+'/'+b,'<span>'+terms[k].name[pt]+'</span><small>'+terms[k].hits.filter(i=>inBook(i,b)).length+'</small>')).join('')+'</div>'+(!found.length?button('#search/'+encodeURIComponent(q),t('Search in the books','Pesquisar nas obras')):'');
}
const plateTypes={
 map:t('Maps','Mapas'),plan:t('Plans & diagrams','Plantas e diagramas'),
 view:t('Views','Vistas'),portrait:t('Portraits','Retratos'),detail:t('Objects & inscriptions','Objetos e inscrições')
};
let plates=[],atPassage=new Map();
function loadPlates(rows){
 plates=rows;
 atPassage.clear();
 for(const p of rows){
  const key=p.book+'/'+p.passage;
  if(!atPassage.has(key))atPassage.set(key,[]);
  atPassage.get(key).push(p.id);
  gallery[p.id]=[p.name[pt],p.description[pt],p.source||source(p.book,p.vol),p.terms,p];
 }
}
const artTitle=t('Illustrations and maps','Ilustrações e mapas');
const inVolume=(b,v)=>plates.filter(p=>p.book===b&&p.vol===v);
const plateURL=p=>root+'assets/plates/'+p.file;
const artVolume=(b,v)=>'#art/'+b+'/'+v;
const volumeLabel=(b,v)=>books[b].short+' · '+vol(v);
function thumbnail(id){
 const [name,caption,,,p]=gallery[id];
 if(!p)return img(id,name);
 return '<img src="'+root+'assets/plates/thumb/'+id+'.webp" width="'+p.width+'" height="'+p.height+'" alt="'+esc(caption)+'" loading="lazy" decoding="async">';
}
function images(ids){
 if(!ids.length)return '';
 return '<div class="gallery">'+ids.map(id=>{
  const [name,,,,p]=gallery[id];
  const info=p?volumeLabel(p.book,p.vol):t('Context','Contexto');
  return action('#image/'+id,'<span class="mount">'+thumbnail(id)+'</span><div><small>'+info+'</small>'+esc(name)+' ↗</div>');
 }).join('')+'</div>';
}
function routeMap(){
 return action(root+'mitford-map.html?lang='+t('en','pt'),
  '<span><small>Mitford · 1843</small><strong>'+t('From England to Ceylon','Da Inglaterra ao Ceilão')+'</strong>'+
  t('Explore the interactive map','Explorar o mapa interativo')+' →</span>'+
  '<img src="'+root+'assets/mitford-route.jpg" width="2000" height="521" alt="">','route-map');
}
function artPage(b,v,kind){
 namePage(artTitle);
 const groups=Object.keys(books).flatMap(book=>[1,2].map(num=>[book,num]));
 const selected=groups.find(([book,num])=>book===b&&String(num)===v);
 const subset=selected?inVolume(...selected):plates;
 const base=selected?artVolume(...selected):'#art/all/0';
 const includeMap=!selected||b==='mitford';
 const type=Object.hasOwn(plateTypes,kind)&&(subset.some(p=>p.kind===kind)||(includeMap&&kind==='map'))?kind:'';
 const suffix=type?'/'+type:'';
 const pill=(url,name,on)=>'<a href="'+url+'"'+(on?' class="on" aria-current="page"':'')+'>'+name+'</a>';
 const volumes='<div class="pills">'+pill(type?'#art/all/0'+suffix:'#art',t('All volumes','Todos os volumes'),!selected)+
 groups.map(([book,num])=>pill(artVolume(book,num)+(inVolume(book,num).some(p=>p.kind===type)||(book==='mitford'&&type==='map')?suffix:''),volumeLabel(book,num),selected&&b===book&&Number(v)===num)).join('')+'</div>';
 const types='<div class="pills formats">'+pill(base,t('All types','Todos os tipos'),!type)+Object.entries(plateTypes).map(([k,name])=>{
  const count=subset.filter(p=>p.kind===k).length+Number(includeMap&&k==='map');
  return count?pill(base+'/'+k,name+' · '+count,type===k):'';
 }).join('')+'</div>';
 let body=(selected&&!books[b].journey?'':selected?'<div class="actions">'+action(journeyURL(journeyKey(...selected)),journeyTitle+' →')+'</div>':routeIntro())+volumes+types;
 if(includeMap&&(!type||type==='map'))body+=routeMap();
 for(const [book,num] of selected?[selected]:groups){
  const list=inVolume(book,num).filter(p=>!type||p.kind===type);
  if(!list.length)continue;
  body+='<div class="headrow"><h2>'+volumeLabel(book,num)+' <small class="count">'+list.length+'</small></h2>'+
   action('#book/'+book,t('Open book','Abrir obra')+' →')+'</div>'+images(list.map(p=>p.id));
 }
 if(!selected&&!type)body+='<h2>'+t('Related images','Imagens de contexto')+'</h2>'+images(Object.keys(gallery).filter(k=>!gallery[k][4]));
 return section(artTitle,'<p class="desc">'+t('Explore the original illustrations in the collection. Open an image to enlarge it, see its source or read the related passage.','Explore as ilustrações originais das obras do acervo. Abra uma imagem para ampliá-la, consultar a fonte ou ler a passagem relacionada.')+'</p>'+body);
}
function zoomable(src,alt,w,h){
 const size=w&&h?' width="'+w+'" height="'+h+'"':'';
 return '<button type="button" class="fullimage" aria-haspopup="dialog">'+
  '<img src="'+esc(src)+'" alt="'+esc(alt)+'"'+size+'><span>'+t('Enlarge','Ampliar')+
  (size?' · '+w+' × '+h+' px':'')+'</span></button>';
}

function openZoom(source){
 const dialog=document.createElement('dialog');
 dialog.className='art-zoom';
 dialog.setAttribute('aria-labelledby','zoom-title');
 dialog.innerHTML='<div class="zoom-controls"><strong id="zoom-title"></strong>'+
  '<button type="button" data-out aria-label="'+t('Zoom out','Diminuir')+'">−</button>'+
  '<output></output><button type="button" data-in aria-label="'+t('Zoom in','Ampliar')+'">+</button>'+
  '<button type="button" data-fit>'+t('Fit','Ajustar')+'</button>'+
  '<button type="button" data-close autofocus>'+t('Close','Fechar')+' ×</button></div>'+
  '<div class="zoom-stage" tabindex="0"><img draggable="false" alt=""></div>';
 const find=q=>dialog.querySelector(q);
 const stage=find('.zoom-stage'),img=find('img'),plus=find('[data-in]'),minus=find('[data-out]');
 find('strong').textContent=$('main h1').textContent;
 img.alt=source.alt;
 let scale=1,fit=1,drag=null;
 // Preserve the point beneath the cursor, or the centre when using the toolbar.
 function zoom(factor,event){
  if(!img.naturalWidth)return;
  const box=stage.getBoundingClientRect(),before=img.getBoundingClientRect();
  const x=event?event.clientX:box.left+stage.clientWidth/2;
  const y=event?event.clientY:box.top+stage.clientHeight/2;
  const max=Math.max(4,fit*4);
  scale=Math.min(max,Math.max(fit,factor));
  img.style.width=Math.max(1,Math.floor(img.naturalWidth*scale))+'px';
  minus.disabled=scale===fit;
  plus.disabled=scale===max;
  find('output').textContent=Math.round(scale*100)+'%';
  stage.classList.toggle('magnified',scale>fit);
  const after=img.getBoundingClientRect();
  if(before.width&&before.height){
   stage.scrollLeft+=after.left+(x-before.left)*after.width/before.width-x;
   stage.scrollTop+=after.top+(y-before.top)*after.height/before.height-y;
  }
 }
 function reset(){
  if(!img.naturalWidth)return;
  img.style.width='1px';
  fit=Math.min(stage.clientWidth/img.naturalWidth,stage.clientHeight/img.naturalHeight);
  zoom(fit);
 }
 plus.onclick=()=>zoom(scale*1.5);
 minus.onclick=()=>zoom(scale/1.5);
 find('[data-fit]').onclick=reset;
 find('[data-close]').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='+'||e.key==='=')zoom(scale*1.5);
  else if(e.key==='-')zoom(scale/1.5);
  else if(e.key==='0')reset();
  else return;
  e.preventDefault();
 };
 stage.addEventListener('wheel',e=>{
  if(e.ctrlKey||!e.deltaY)return;
  e.preventDefault();
  zoom(scale*(e.deltaY<0?1.2:1/1.2),e);
 },{passive:false});
 // Touch users pan with the browser's native scrolling.
 img.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button!==0)return;
  drag={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop,moved:false};
  img.setPointerCapture(e.pointerId);
 };
 img.onpointermove=e=>{
  if(!drag||!img.hasPointerCapture(e.pointerId))return;
  const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
  if(Math.hypot(dx,dy)>4)drag.moved=true;
  if(drag.moved){
   stage.scrollLeft=drag.left+dx;
   stage.scrollTop=drag.top+dy;
  }
 };
 img.onpointercancel=()=>{drag=null};
 img.onclick=e=>{
  if(!drag?.moved)zoom(scale===fit?fit*2:fit,e);
  drag=null;
 };
 const dismiss=()=>dialog.close();
 dialog.onclose=()=>{
  window.removeEventListener('resize',reset);
  window.removeEventListener('hashchange',dismiss);
  dialog.remove();
 };
 document.body.append(dialog);
 dialog.showModal();
 window.addEventListener('resize',reset);
 window.addEventListener('hashchange',dismiss);
 img.onload=reset;
 img.src=source.currentSrc||source.src;
}


function imagePage(id){
 const [name,caption,url,refs,p]=gallery[id];
 namePage(name);
 if(!p)return section(name,'<p class="desc">'+caption+' '+action(url,t('Source ↗','Fonte ↗'))+'</p><div class="actions">'+copyBtn(name+'. '+caption+' '+url,'#image/'+id)+(books[id]?action('#book/'+id,t('Read the book','Ler a obra')):action(id==='hamadan'?'hamadan.html':'baghdad.html',t('View in episode','Ver no episódio')))+'</div>'+chips(refs)+zoomable(root+'assets/'+id+'.jpg',name),crumb('#art',artTitle));
 const list=inVolume(p.book,p.vol),i=list.indexOf(p),o=books[p.book],index=idMap.get(p.book+'/'+p.passage);
 const credit=o.name+'. <i>'+o.titles[0]+'</i>, '+vol(p.vol)+'. '+o.pub+', '+o.year+'.';
 const cite=name+'. '+credit.replace(/<\/?i>/g,'')+' '+caption+' '+url;
 const full=plateURL(p);
 const move=(j,prev)=>list[j]?action('#image/'+list[j].id,(prev?'← ':'')+esc(list[j].name[pt])+(prev?'':' →')):action(artVolume(p.book,p.vol),artTitle);
 return '<div class="wrap section plate">'+crumb(artVolume(p.book,p.vol),artTitle+' · '+volumeLabel(p.book,p.vol))+
  '<div class="plategrid"><div class="platenotes">'+eyebrow(plateTypes[p.kind]+' · '+(i+1)+' / '+list.length)+'<h1>'+esc(name)+'</h1><p class="lead">'+esc(caption)+'</p>'+
  '<p class="metadata">'+credit+' '+action(url,t('Original edition ↗','Edição original ↗'))+'</p>'+
  '<div class="actions">'+button(link(index),t('Read the passage','Ler a passagem'))+copyBtn(cite,'#image/'+id)+'</div>'+
  '<p class="metadata">'+esc(label(index))+'</p>'+chips(refs)+
  (id==='tigris'?action('baghdad.html#map',t('View in episode','Ver no episódio')+' →'):'')+'</div>'+
  '<div class="plateprint">'+zoomable(full,caption,p.width,p.height)+'</div></div>'+
  '<div class="pager">'+move(i-1,true)+move(i+1,false)+'</div></div>';
}
function inText(b,rid){
 const ids=atPassage.get(b+'/'+rid);
 if(!ids)return '';
 return '<div class="plates-inline">'+ids.map(id=>{
  const [name,,,,p]=gallery[id];
  return '<figure>'+action('#image/'+id,thumbnail(id)+'<span>'+(b==='nineveh'?t('View image','Ver imagem'):esc(name))+' ↗</span>')+'</figure>';
 }).join('')+'</div>';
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
  return '<sup>'+action(link(i),({tn:t('TN ','NT '),ne:t('Ed. ','NE ')}[records[i][2]]||'')+(chapters[records[i][0]].numbers?.[id]??Number(id.match(/\d+$/)[0])),records[i][2]==='tn'?'fn tn':'fn')+'</sup>';
 });
}
function format(s,b){
 return s.split(/\n\s*\n/).map(block=>{
  if(/^\s*\|/.test(block))return '<div class="table"><table>'+block.trim().split('\n').filter(x=>!/^\|\s*:?-+/.test(x)).map((row,j)=>'<tr>'+row.split('|').slice(1,-1).map(cell=>j?'<td>'+inline(cell,b)+'</td>':'<th>'+inline(cell,b)+'</th>').join('')+'</tr>').join('')+'</table></div>';
  return '<p'+(block.startsWith('> ')?' class="quote"':'')+'>'+inline(block.replace(/^> /gm,''),b).replaceAll('\n','<br>')+'</p>';
 }).join('');
}
// The published English text stays untouched. Calls are placed while the page is drawn.
function marked(b,rid,s){
 let out='',last=0;
 for(const [end,note] of annotations.calls[b+'/'+rid]||[]){out+=s.slice(last,end)+'[^'+note+']';last=end}
 return out+s.slice(last);
}
const notesTitle=t('Translator’s Notes','Notas do tradutor'),placesTitle=t('Places in the notes','Lugares nas notas');
const noteKinds={
 correction:t('Correction','Correção'),place:t('Place','Lugar'),person:t('Person','Pessoa'),
 reference:t('Reference','Referência'),glossary:t('Glossary','Glossário'),note:t('Context','Contexto')
};
const certainties={probable:t('Probable','Provável'),possible:t('Possible','Possível'),undetermined:t('Not confirmed','Não confirmado')};
const placeKinds={
 city:t('City','Cidade'),town:t('Town','Cidade'),village:t('Village','Povoado'),river:t('River','Rio'),lake:t('Lake','Lago'),
 island:t('Island','Ilha'),mountains:t('Mountains','Montanhas'),pass:t('Mountain pass','Passo de montanha'),
 district:t('District','Distrito'),square:t('Square','Praça'),shrine:t('Shrine','Santuário')
};
const relations={visited:t('On the route','No percurso'),seen:t('Seen from the route','Avistado do percurso'),mentioned:t('Mentioned','Citado')};
const countries={
 AF:t('Afghanistan','Afeganistão'),AL:t('Albania','Albânia'),BG:t('Bulgaria','Bulgária'),HR:t('Croatia','Croácia'),IL:t('Israel','Israel'),
 IN:t('India','Índia'),IQ:t('Iraq','Iraque'),IR:t('Iran','Irã'),IT:t('Italy','Itália'),LB:t('Lebanon','Líbano'),LK:t('Sri Lanka','Sri Lanka'),
 ME:t('Montenegro','Montenegro'),MK:t('North Macedonia','Macedônia do Norte'),PK:t('Pakistan','Paquistão'),PS:t('West Bank','Cisjordânia'),
 SI:t('Slovenia','Eslovênia'),SY:t('Syria','Síria'),TR:t('Turkey','Turquia')
};
const notesIntro=()=>'<p class="desc">'+t('Notes by '+translator+', the Brazilian Portuguese translator, adapted for readers of the English original. They are not part of the historical text.','Notas de '+translator+', tradutor da obra. Não fazem parte do texto histórico.')+' '+action('about.html#notes',t('About the notes','Sobre as notas'))+'</p>';
const annotationPills=on=>'<div class="pills">'+Object.entries({all:t('All','Todas'),...noteKinds,places:placesTitle}).map(([id,n])=>action('#annotations/'+id,n,id===on?'on':'')).join('')+'</div>';
async function annotationsPage(kind='all',b='all',p){
 namePage(notesTitle);
 const list=records.map((r,i)=>i).filter(i=>records[i][2]==='tn'&&!onlyPortuguese(i)&&(kind==='all'||(annotations.notes[recordKey(i)]?.kind||'note')===kind));
 return section(notesTitle,notesIntro()+annotationPills(kind)+await results(list,'#annotations/'+kind,b,p,[]),crumb('#index',t('Index','Índice')));
}
function placesPage(){
 namePage(placesTitle);
 const rows=Object.entries(places).sort((x,y)=>x[1].name[pt].localeCompare(y[1].name[pt],pt?'pt-BR':'en'));
 return section(placesTitle,'<p class="desc">'+t('Modern names for places as they are spelled in Mitford’s account.','Nomes atuais dos lugares, ao lado da grafia usada por Mitford.')+'</p>'+annotationPills('places')+eyebrow(rows.length+' '+t('places','lugares'))+
  '<div class="directory">'+rows.map(([k,o])=>action('#place/'+k,'<span>'+esc(o.name[pt])+(o.certainty?' ?':'')+'</span><small>'+esc([...new Set(o.forms.flatMap(f=>f.original))].join(', '))+'</small>')).join('')+'</div><p class="metadata">'+t('? · Probable or unconfirmed identification.','? · Identificação provável ou não confirmada.')+'</p>',crumb('#index',t('Index','Índice')));
}
function placePage(slug){
 const o=places[slug],name=esc(o.name[pt]);
 namePage(o.name[pt]);
 const spellings=[...new Set(o.forms.flatMap(f=>f.original))];
 const position=o.geonames?action('https://www.openstreetmap.org/?mlat='+o.lat+'&mlon='+o.lon+'#map=9/'+o.lat+'/'+o.lon,o.lat.toFixed(3)+', '+o.lon.toFixed(3)+' ↗')+' · '+action('https://www.geonames.org/'+o.geonames+'/','GeoNames ↗'):t('No verified coordinates recorded.','Sem coordenadas verificadas.');
 const rows=[
  [t('In Mitford','Em Mitford'),spellings.map(esc).join(', ')],
  [t('Type','Tipo'),placeKinds[o.type]],
  [t('Country','País'),o.countries.map(c=>countries[c]).join(', ')],
  [t('Identification','Identificação'),o.certainty?certainties[o.certainty]:t('Given in the translator’s note','Indicada na nota do tradutor')],
  [t('Position','Posição'),position]
 ];
 return section(name,'<div class="table"><table class="place">'+rows.map(([a,b])=>'<tr><th scope="row">'+a+'</th><td>'+b+'</td></tr>').join('')+'</table></div>'+
  '<h2>'+t('Passages','Trechos')+'</h2><div class="actions placerefs">'+o.forms.map(f=>{
   const i=idMap.get('mitford/'+f.note);
   return action(link(i),esc(label(i))+' · '+relations[f.relation]+' →');
  }).join('')+'</div>'+(o.mapStop?'<div class="actions">'+action(root+'mitford-map.html?lang='+t('en','pt-BR')+'#stop-'+o.mapStop,t('Mitford’s map','Mapa de Mitford')+' →')+'</div>':''),crumb('#annotations/places',placesTitle));
}
function noteExtras(meta){
 const type=pt?'':[meta.kind==='note'?'':noteKinds[meta.kind],certainties[meta.certainty]].filter(Boolean).join(' · ');
 const refs=pt?'':(meta.sources||[]).map(k=>'<a href="'+esc(annotations.sources[k][1])+'">'+inline(annotations.sources[k][0])+' ↗</a>').join('; ');
 return [type?'<p class="tntype">'+type+'</p>':'',
  (refs?'<p class="tnsource">'+(meta.sources.length>1?'Sources':'Source')+': '+refs+'</p>':'')+
  (meta.place?'<p class="tnsource">'+action('#place/'+meta.place,t('Place record','Ficha do lugar')+' →')+'</p>':'')];
}
const notesHidden=()=>stash('tn')==='hide';
const toggleText=()=>notesHidden()?t('Show translator’s notes','Mostrar notas do tradutor'):t('Hide translator’s notes','Ocultar notas do tradutor');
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
 const target=idMap.get(b+'/'+id),c=records[target][0],h=chapters[c],o=books[b],[data,route]=await Promise.all([get(c),get("journeys").catch(()=>({chapters:{}}))]),title=h.name[pt];
 namePage(o.short+' · '+vol(h.vol)+' · '+title);
 const credit=creditLine(b);
 let cs=Object.keys(chapters).filter(k=>chapters[k].book===b),n=cs.indexOf(c);
 let back={},items=[],subjectCounts={};
 // An author's note can itself carry a translator's note.
 function gather(i){
  const rid=records[i][1],calls=(pt?'':marked(b,rid,data[rid][0]))+data[rid][1];
  for(const m of calls.matchAll(/\[\^([\w-]+)\]/g)){
   const j=idMap.get(b+'/'+m[1]);
   if(back[j]!==undefined||(onlyPortuguese(j)&&j!==target))continue;
   back[j]=i;items.push(j);gather(j);
  }
 }
 const options=cs.map(k=>'<option value="'+link(chapters[k].start)+'"'+(k===c?' selected':'')+'>'+vol(chapters[k].vol)+' · '+chapters[k].name[pt]+'</option>').join('');
 for(let i=h.start;i<h.end;i++){
  const [,rid,kind]=records[i];
  if(noteHeadings[kind])continue;
  items.push(i);
  gather(i);
 }
 const row=i=>{
  const [,rid,kind,pg]=records[i],pair=data[rid],heading=noteHeadings[kind];
  const note=!!heading;
  const arts=byRecord[i],e=episodes.find(x=>arts.includes(x[1]));
  arts.forEach(k=>subjectCounts[k]=(subjectCounts[k]||0)+1);
  const language=pt||!pair[0]?'pt-BR':'en';
  let textHTML='<div lang="'+language+'" class="column">'+format(pt||!pair[0]?pair[1]:marked(b,rid,pair[0]),b)+'</div>';
  const foreign=onlyPortuguese(i),meta=annotations.notes[b+'/'+rid];
  if(meta){const [before,after]=noteExtras(meta);textHTML=before+textHTML+after}
  if(foreign)textHTML='<details class="translated"'+(target===i?' open':'')+'><summary>Português · '+translator+'</summary>'+textHTML+'</details>';
  const joined=foreign&&idMap.get(b+'/'+annotations.merged[b+'/'+rid]);
  if(joined)textHTML+='<p class="tnsource">'+action(link(joined),'In English, this note forms part of another →')+'</p>';
  const destination=h.targets?.[rid];
  if(destination)textHTML+=action(destination,(destination.startsWith('#image/')?t('View image','Ver imagem'):t('Read chapter','Ler capítulo'))+' →','artlink');
  const original=h.scans?.[rid]||pg[0];
  const citation=o.name+'. '+o.titles[0]+'. '+o.pub+', '+o.year+'. '+label(i)+' ['+rid+']'+(kind!=='ne'&&(pt||!pair[0])?' · '+(o.credit||'Trad. '+translator):kind==='tn'?' · '+translator:'');
  return '<article class="pass '+kind+(target===i?' selected':'')+'" id="'+rid+'">'+
   '<div class="loc">'+action(link(i),(page(pg)||(b==='nineveh'?'PDF '+original:'PT'))+' &nbsp; § '+(note?heading+' ':'')+(h.numbers?.[rid]??(b==='nineveh'?i-h.start+1:Number(rid.match(/\d+$/)?.[0]||1))))+
   (note?action(link(back[i]),'↩ '+t('Return to text','Voltar ao texto')):'')+
   (e?action(e[0]+'.html',e[2]+' →','episode-link'):'')+
   '<details><summary>'+t('Links','Ligações')+' · '+arts.length+'</summary><div>'+chips(arts)+'<div class="actions">'+copyBtn(citation,link(i))+(original?action(source(b,h.vol,original),t('Original ↗','Original ↗')):'')+'</div></div></details></div>'+
   (!pt&&kind==='pref'?'<small>Português · '+translator+'</small>':'')+textHTML+inText(b,rid)+journeyLinks(route,c,rid)+'</article>';
 };
 const html=items.map(row).join('');
 const move=val=>cs[val]?action(link(chapters[cs[val]].start),(val<n?'← ':'')+vol(chapters[cs[val]].vol)+' · '+chapters[cs[val]].name[pt]+(val>n?' →':'')):action('#book/'+b,t('Contents','Sumário'));
 return '<div class="readbar"><div class="wrap">'+action('#book/'+b,'← '+o.short)+'<select id="chap" aria-label="'+t('Chapter','Capítulo')+'">'+options+'</select><a class="swap" href="'+(pt?'../':'pt/')+'index.html" hreflang="'+(pt?'en':'pt-BR')+'" title="'+(pt?'English':'Português')+'">'+t('PT','EN')+'</a><button data-size="-1" aria-label="'+t('Smaller text','Diminuir texto')+'">A−</button><button data-size="1" aria-label="'+t('Larger text','Aumentar texto')+'">A+</button><archive-theme></archive-theme></div></div>'+
 '<div class="wrap section reader"><div class="titleblock">'+eyebrow(o.name+' · '+vol(h.vol))+'<h1>'+title+'</h1><p class="metadata">'+o.titles[pt]+' · '+o.year+(credit?'<br>'+credit:'')+'</p>'+
 journeyLinks(route,c)+'<details class="topics"><summary>'+t('Chapter index','Índice do capítulo')+'</summary>'+chips(Object.keys(subjectCounts).sort((a,b)=>subjectCounts[b]-subjectCounts[a]))+'</details>'+(items.some(i=>records[i][2]==='tn')?'<button type="button" class="tn-toggle">'+toggleText()+'</button>':'')+'</div>'+
 html+'<div class="pager">'+move(n-1)+move(n+1)+'</div><p class="desc">'+method()+'</p></div>';
}

function decode(v){try{return decodeURIComponent(v)}catch{return ''}}
function parts(){return location.hash.slice(1).split('/').map(decode)}
function font(scale=0){
 const size=Math.max(16,Math.min(30,(Number(stash('font'))||20)+scale));
 main.style.setProperty('--body-size',size+'px');stash('font',size);
}
// Contextual images are separate from the plates printed in the two travel books.
const journeyTitle=t('Illustrated journeys','Viagens ilustradas');
const journeyKey=(book,v)=>book+'-v'+v+'-c'+(book==='layard'&&v===2?'11':'01');
const journeyURL=(key,id)=>'#journey/'+key+(id?'/'+id:'');
const stepKinds={
 direct:t('In the account','No relato'),
 likely:t('Probable route','Percurso provável'),
 sight:t('Seen in passing','Vista de passagem'),
 return:t('Return or continued stay','Retorno ou continuação')
};
const viewKinds={
 view:t('View or detail','Vista ou detalhe'),
 historic:t('Historical scene or reconstruction','Cena histórica ou reconstituição'),
 plan:t('Plan or technical drawing','Planta ou desenho técnico')
};
const viewFile=(im,thumb=false)=>root+'assets/journeys/'+(thumb?'thumb/':'')+im.file+'.webp?v='+im.w+'x'+im.h;
const viewThumb=im=>'<img src="'+viewFile(im,true)+'" width="'+im.w+'" height="'+im.h+'" loading="lazy" decoding="async" alt="'+esc(im.name[pt])+'">';
const routeIntro=()=>action('#journey','<div>'+eyebrow(t('Historical views · 1839–1845','Vistas históricas · 1839–1845'))+'<strong>'+journeyTitle+' →</strong><span>'+
 t('Explore 73 places through 443 illustrations from other books.','Explore 73 lugares em 443 ilustrações de outras obras.')+'</span></div>','journey-intro');

function journeyLinks(route,k,rid){
 const chapter=route.chapters[k];
 if(!chapter)return '';
 if(!rid)return action(journeyURL(k),journeyTitle+' · '+chapter.stops.length+' '+t('stops','etapas')+' →','artlink');
 const stops=chapter.stops.filter(s=>s.passage===rid);
 if(!stops.length)return '';
 return '<details class="route-links"><summary>'+t('Illustrated places','Locais ilustrados')+' · '+stops.length+'</summary><div class="chips">'+stops.map(s=>
  action(journeyURL(k,s.id),esc(route.places[s.place][pt])+(s.kind==='likely'?' · '+stepKinds.likely:''))).join('')+'</div></details>';
}
const pathName=k=>volumeLabel(chapters[k].book,chapters[k].vol)+' · '+chapters[k].name[pt];
const pathOption=(url,label,selected)=>'<option value="'+esc(url)+'"'+(selected?' selected':'')+'>'+esc(label)+'</option>';
const stepName=(route,s)=>Number(s.id.slice(1))+' · '+route.places[s.place][pt]+(s.kind==='likely'?' ?':'');
function stepRefs(k,s){
 const i=idMap.get(chapters[k].book+'/'+s.passage);
 const refs=[action(link(i),esc(label(i))+' →')];
 if(s.corroboration){
  const m=idMap.get('mitford/'+s.corroboration);
  refs.push(action(link(m),esc(label(m))+' →'));
 }
 return '<div class="actions step-refs">'+refs.join('')+'</div>';
}
async function journeys(key,id,art){
 const [route,{images:views,sources}]=await Promise.all([get('journeys'),get('views')]);
 const groups=Object.keys(route.chapters);
 const stops=groups.flatMap(k=>route.chapters[k].stops.map(s=>({...s,k})));
 const directory=new Map();
 for(const [code,im] of Object.entries(views)){
  if(im.variantOf)continue;
  if(!directory.has(im.place))directory.set(im.place,[]);
  directory.get(im.place).push(code);
 }
 const pick=t('Find a place','Ir para um local');
 const select=(label,options)=>'<label>'+label+'<select data-route>'+options+'</select></label>';
 const places=select(pick,pathOption('',t('Choose a stop…','Escolha uma etapa…'),!id)+[...stops].sort((a,b)=>route.places[a.place][pt].localeCompare(route.places[b.place][pt],pt?'pt-BR':'en')).map(s=>
  pathOption(journeyURL(s.k,s.id),route.places[s.place][pt]+' · '+pathName(s.k)+' · '+Number(s.id.slice(1))+(s.kind==='likely'?' ?':''),s.id===id)).join(''));
 const bad=()=>section(t('Journey not found','Percurso não encontrado'),button('#journey',journeyTitle));
 if(art){
  const s=stops.find(s=>s.id===id), im=Object.hasOwn(views,art)&&views[art];
  if(!s||!im||s.place!==im.place)return bad();
  const main=im.variantOf||art;
  const list=directory.get(s.place),n=list.indexOf(main),f=sources[im.source],full=viewFile(im);
  const editions=Object.entries(views).filter(([code,v])=>code!==art&&(v.variantOf||code)===main)
   .map(([code,v])=>action('#view/'+id+'/'+code,esc(sources[v.source].edition[pt]+' · '+v.ref[pt])+' →')).join('');
  const locationName=route.places[s.place][pt],name=im.name[pt];
  const credit=[f.credit[pt],f.title,f.edition[pt],im.ref[pt],'PDF '+im.page].join(' · ');
  const cite=[locationName,name,credit,f.url].filter(Boolean).join('. ');
  const move=j=>list[j]?action('#view/'+s.id+'/'+list[j],(j<n?'← ':'')+esc(views[list[j]].name[pt])+(j>n?' →':'')):action(journeyURL(s.k,id),esc(locationName));
  namePage(locationName+' · '+name);
  return '<div class="wrap section plate">'+crumb(journeyURL(s.k,id),esc(locationName)+' · '+esc(pathName(s.k)))+
   '<div class="plategrid"><div class="platenotes">'+eyebrow(viewKinds[im.kind]+' · '+(n+1)+' / '+list.length)+
   '<h1>'+esc(name)+'</h1><p class="metadata">'+esc(f.credit[pt])+'. <i>'+esc(f.title)+'</i>. '+esc(f.edition[pt])+' · '+esc(im.ref[pt])+' · PDF '+im.page+'</p>'+
   '<div class="actions">'+(f.url?action(f.url,t('Source volume ↗','Volume de origem ↗')):'')+copyBtn(cite,'#view/'+s.id+'/'+art)+'</div>'+
   (editions?'<div class="view-story">'+eyebrow(t('Same engraving in another edition','Mesma gravura em outra edição'))+editions+'</div>':'')+
   '<div class="view-story">'+eyebrow(s.kind==='direct'?t('Travel account','Relato de viagem'):stepKinds[s.kind])+stepRefs(s.k,s)+'</div></div>'+
   '<div class="plateprint">'+zoomable(full,locationName+' · '+name,im.w,im.h)+
   '</div></div><div class="pager">'+move(n-1)+move(n+1)+'</div></div>';
 }
 if(key&&!groups.includes(key))return bad();
 namePage(journeyTitle+(key?' · '+pathName(key):''));
 if(!key){
  const covers=['d1_307','d1_579','r1_258','r9_38'];
  const cards=[['layard',1],['layard',2],['mitford',1],['mitford',2]].map(([b,v],i)=>{
   const list=groups.filter(k=>chapters[k].book===b&&chapters[k].vol===v);
   const first=list[0],last=list.at(-1);
   return action(journeyURL(first),viewThumb(views[covers[i]])+'<div>'+eyebrow(volumeLabel(b,v))+'<h3>'+esc(books[b].titles[pt])+'</h3><p>'+t('Chapters','Capítulos')+' '+Number(first.slice(-2))+'–'+Number(last.slice(-2))+' →</p></div>','scene');
  }).join('');
  return section(journeyTitle,'<p class="lead">'+t('Explore the routes chapter by chapter. The selection brings together 443 illustrations of 73 places from eight other works.','Siga os itinerários capítulo a capítulo. A seleção reúne 443 ilustrações de 73 lugares, extraídas de outras oito obras.')+'</p>'+
   '<div class="route-filter">'+places+'</div><div class="two route-books">'+cards+'</div><p class="desc">'+t('Dates refer to the journeys. Some views depict a different period. A question mark identifies a probable stop inferred from Mitford’s account. Different editions may reproduce the same image.','As datas se referem às viagens. Algumas imagens retratam outras épocas. A interrogação indica uma etapa provável inferida do relato de Mitford. Edições distintas podem reproduzir a mesma gravura.')+'</p>',crumb('#art',artTitle));
 }
 const c=route.chapters[key],h=chapters[key],i=groups.indexOf(key);
 const s=id&&c.stops.find(o=>o.id===id);
 if(id&&!s)return bad();
 const number=stops.findIndex(o=>o.id===id);
 const levels=groups.filter(k=>chapters[k].book===h.book&&chapters[k].vol===h.vol);
 const bar='<div class="route-filter">'+select(t('Book and volume','Obra e volume'),groups.filter(k=>k===journeyKey(chapters[k].book,chapters[k].vol)).map(k=>
  pathOption(journeyURL(k),volumeLabel(chapters[k].book,chapters[k].vol),k===levels[0])).join(''))+
  select(t('Chapter','Capítulo'),levels.map(k=>pathOption(journeyURL(k),chapters[k].name[pt]+(route.chapters[k].stops.length?'':' (0)'),k===key)).join(''))+places+'</div>';
 const move=d=>{
  const dest=s?stops[number+d]:groups[i+d];
  if(!dest)return action('#journey',journeyTitle);
  const title=s?stepName(route,dest):pathName(dest);
  return action(s?journeyURL(dest.k,dest.id):journeyURL(dest),(d<0?'← ':'')+esc(title)+(d>0?' →':''));
 };
 const pager='<div class="pager">'+move(-1)+move(1)+'</div>';
 const pill=(target,title,on)=>'<a href="'+target+'"'+(on?' class="on" aria-current="page"':'')+'>'+esc(title)+'</a>';
 const choices='<div class="pills route-stops">'+pill(journeyURL(key),t('Whole chapter','Capítulo inteiro'),!s)+
  c.stops.map(o=>pill(journeyURL(key,o.id),stepName(route,o),o.id===id)).join('')+'</div>';
 const probable=(s?s.kind==='likely':c.stops.some(o=>o.kind==='likely'))?'<p class="metadata">'+t('? · Layard summarises this stretch. The stops marked here are inferred from Mitford’s account.','? · Layard resume este trajeto. As etapas assinaladas são inferidas do relato de Mitford.')+'</p>':'';
 const contents=(s?[s]:c.stops).map(o=>{
  const list=directory.get(o.place);
  const other=s?stops.filter(x=>x.place===o.place&&x.id!==id):[];
  return '<section class="route-stop">'+eyebrow(t('Stop ','Etapa ')+Number(o.id.slice(1))+' · '+stepKinds[o.kind])+
   '<h2>'+esc(route.places[o.place][pt])+' <small class="count">'+list.length+'</small></h2>'+stepRefs(key,o)+
   (other.length?'<details><summary>'+t('Other appearances','Outras passagens')+' · '+other.length+'</summary><div class="chips">'+other.map(x=>action(journeyURL(x.k,x.id),esc(pathName(x.k))+' · '+Number(x.id.slice(1))+(x.kind==='likely'?' ?':''))).join('')+'</div></details>':'')+
   '<div class="gallery">'+list.map(code=>{
    const im=views[code],f=sources[im.source];
    return action('#view/'+o.id+'/'+code,'<span class="mount">'+viewThumb(im)+'</span><div><small>'+esc(f.credit[pt])+' · '+esc(im.ref[pt])+'</small>'+esc(im.name[pt])+' ↗</div>');
   }).join('')+'</div></section>';
 }).join('');
 const nav=s||c.stops.length>8?'<details class="all-stops"'+(!s&&!window.matchMedia?.('(max-width: 700px)').matches?' open':'')+'><summary>'+t('Places in this chapter','Locais neste capítulo')+' · '+c.stops.length+'</summary>'+choices+'</details>':choices;
 return section(esc(h.name[pt]),'<div class="actions">'+action(link(h.start),t('Read chapter','Ler capítulo')+' →')+action('#book/'+h.book,esc(books[h.book].titles[pt]))+'</div>'+bar+
  (contents?nav+probable:'<p class="desc">'+t('No matching views in this collection.','Nenhuma imagem deste acervo foi associada ao capítulo.')+'</p>')+
  pager+contents+(contents?pager:''),crumb('#journey',journeyTitle)+eyebrow(volumeLabel(h.book,h.vol)+' · '+esc(c.date[pt])));
}


async function render(){
 const [r,a,b,c]=parts();
 if(r==='main'){main.focus();return}
 if(/^(compare|map|notes|timeline|sources|p307|p308|reader|layard|mitford|accounts|arrival|omission|nimrud|dig|shrine|hearsay|bridge|landing)$/.test(r)){location.replace('baghdad.html'+location.hash);return}
 if(r==='image'&&(a==='mashhad-herat'||a==='herat-kandahar')){
  location.replace('#read/mitford/'+(a==='mashhad-herat'?'v2-c02-p0048':'v2-c03-p0024'));return;
 }
 const job=++serial;
 tracking=null;
 languages(location.hash);
 let active=({book:'library',read:'library',entry:'index',image:'art',journey:'art',view:'art',annotations:'index',place:'index'})[r]||r||'library';
 for(const el of $$('nav a'))if(el.dataset.nav===active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');
 main.setAttribute('aria-busy','true');
 let body,read=false;
 try{
  if(!terms){
   const [data,rows,notes,lands]=await Promise.all([get('catalog'),get('plates'),get('translator-notes'),get('places')]);
   if(job!==serial)return;
   ({chapters,terms,records}=data);
   loadPlates(rows);
   keys=Object.keys(terms).sort((x,y)=>terms[x].name[pt].localeCompare(terms[y].name[pt],pt?'pt-BR':'en'));
   records.forEach(([k,id],i)=>{idMap.set(chapters[k].book+'/'+id,i);byRecord[i]=[]});
   loadNotes(notes,lands);
   keys.forEach(k=>terms[k].hits.forEach(i=>byRecord[i].push(k)));
  }
  const scope=Object.hasOwn(books,b)?b:'all';
  if(!r||r==='library')body=home();
  else if(r==='book'&&Object.hasOwn(books,a))body=book(a);
  else if(r==='read'&&idMap.has(a+'/'+b)){body=await reader(a,b);read=true}
  else if(r==='index')body=indexPage(Object.hasOwn(cats,a)?a:'all',scope,c);
  else if(r==='entry'&&Object.hasOwn(terms,a))body=await entry(a,scope,c);
  else if(r==='search')body=await search(a,scope,c);
  else if(r==='annotations')body=a==='places'?placesPage():await annotationsPage(Object.hasOwn(noteKinds,a)?a:'all',scope,c);
  else if(r==='place'&&Object.hasOwn(places,a))body=placePage(a);
  else if(r==='journey')body=await journeys(a,b);
  else if(r==='view'&&a&&b)body=await journeys(null,a,b);
  else if(r==='art')body=artPage(a,b,c);
  else if(r==='image'&&Object.hasOwn(gallery,a))body=imagePage(a);
  else if(r==='episodes'){
   let title=t('Episodes','Episódios');namePage(title);body=section(title,'<p class="desc">'+t('One event, two accounts. Compare the texts, editorial notes, maps and timelines.','Um acontecimento, dois relatos. Compare os textos, as notas editoriais, os mapas e as linhas do tempo.')+'</p>'+episodeCards()+chips(['arrival','farewell']));
  }else body=section(t('Page not found','Página não encontrada'),button('#library',t('Library','Biblioteca')));
 }catch(e){
  console.error(e);read=false;
  body=section(t('Could not open this page','Não foi possível abrir esta página'),'<button id="retry">'+t('Try again','Tentar de novo')+'</button>');
 }
 if(job!==serial)return;
 document.body.classList.toggle('reading',read);
 document.body.classList.toggle('hide-tn',read&&notesHidden());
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
 const roman=x=>/^(?=.)x{0,3}(?:ix|iv|v?i{0,3})$/.test(x);
 const num=x=>x==='65 [bis]'?66:roman(x)?[...x].reduce((n,d,i)=>n+(d==='x'?10:d==='v'?5:/[vx]/.test(x[i+1])?-1:1),0):Number(x);
 const i=records.findIndex(([c,,kind,pg])=>chapters[c].book===b&&chapters[c].vol===+v&&pg.length&&roman(p)===roman(pg[0])&&num(pg[0])<=num(p)&&num(pg[1])>=num(p));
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
 if(e.target.hasAttribute('data-route')&&e.target.value)location.hash=e.target.value;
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
 if(el.matches('button.fullimage')){openZoom(el.querySelector('img'));return}
 if(el.id==='retry'){render();return}
 if(el.matches('.tn-toggle')){
  stash('tn',notesHidden()?'show':'hide');
  document.body.classList.toggle('hide-tn',notesHidden());
  el.textContent=toggleText();return;
 }
 if(el.hasAttribute('data-copy')){
  const quote=el.dataset.copy+'. '+site+' · '+t('Web edition','Edição digital')+' 1.0. '+new URL(el.dataset.link,location.href).href;
  try{await navigator.clipboard.writeText(quote);flash(t('Citation copied','Citação copiada'))}catch{prompt(t('Copy citation','Copiar citação'),quote)}
 }
 if(el.dataset.size){
  let ref=document.getElementById(tracking.id),y=ref.getBoundingClientRect().top;
  font(Number(el.dataset.size)*2);
  window.scrollBy(0,ref.getBoundingClientRect().top-y);
 }
 if(el.hash&&el.hash===location.hash&&el.hash.startsWith('#read/'))render();
});
window.addEventListener('hashchange',render);
render();
