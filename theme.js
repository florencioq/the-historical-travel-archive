// Apply the palette before the first paint, even on a direct link to a passage.
(()=>{
 'use strict';
 const key='hta-theme-v1', system=matchMedia('(prefers-color-scheme: dark)');
 const root=document.documentElement;
 const icons={
  light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
  dark:'<path d="M20.9 13.4A9 9 0 0 1 10.6 3.1a9 9 0 1 0 10.3 10.3Z"/>',
  system:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>'
 };
 const icon=value=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[value]+'</svg>';
 let choice='system';
 function apply(value){
  choice=Object.hasOwn(icons,value)?value:'system';
  root.dataset.theme=choice==='system'?(system.matches?'dark':'light'):choice;
  document.querySelectorAll('archive-theme').forEach(el=>el.refresh());
 }
 function restore(){
  try{apply(localStorage.getItem(key))}catch{apply(choice)}
 }
 restore();
 system.addEventListener('change',()=>{if(choice==='system')apply(choice)});
 window.addEventListener('storage',event=>{if(event.key===key||event.key===null)apply(event.newValue)});
 window.addEventListener('pageshow',e=>{if(e.persisted)restore()});

 class ThemePicker extends HTMLElement {
  connectedCallback(){
   const pt=root.lang.startsWith('pt');
   this.label=pt?'Tema':'Theme';
   this.labels=pt?{light:'Claro',dark:'Escuro',system:'Sistema'}:{light:'Light',dark:'Dark',system:'System'};
   this.innerHTML='<button type="button" class="theme-switch" aria-expanded="false"></button>'+
    '<div hidden class="theme-options" role="group" aria-label="'+this.label+'">'+
    Object.entries(this.labels).map(([id,label])=>'<button type="button" data-theme-option="'+id+'">'+icon(id)+label+'</button>').join('')+'</div>';
   this.trigger=this.firstElementChild;
   this.panel=this.lastElementChild;
   this.trigger.onclick=()=>{
    if(!this.panel.hidden)return this.close();
    this.panel.hidden=false;
    this.trigger.setAttribute('aria-expanded','true');
    this.panel.style.right='0px';
    const rect=this.panel.getBoundingClientRect();
    if(rect.left<8)this.panel.style.right=(rect.left-8)+'px';
   };
   this.panel.onclick=e=>{
    const button=e.target.closest('[data-theme-option]');
    if(!button)return;
    apply(button.dataset.themeOption);
    try{localStorage.setItem(key,choice)}catch{}
    this.close(true);
   };
   this.onkeydown=e=>{
    if(e.key==='Escape'&&!this.panel.hidden){e.stopPropagation();this.close(true)}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();
     if(this.panel.hidden)this.trigger.click();
     const items=[...this.panel.children],index=items.indexOf(e.target);
     const next=index<0?this.panel.querySelector('[aria-pressed=true]'):
      items[(index+items.length+(e.key==='ArrowDown'?1:-1))%items.length];
     next.focus();
    }
   };
   this.onfocusout=e=>{if(e.relatedTarget&&!this.contains(e.relatedTarget))this.close()};
   this.refresh();
  }
  close(focus=false){
   this.panel.hidden=true;
   this.trigger.setAttribute('aria-expanded','false');
   if(focus)this.trigger.focus({preventScroll:true});
  }
  refresh(){
   const title=this.label+' · '+this.labels[choice];
   this.trigger.innerHTML=icon(choice);
   this.trigger.title=title;
   this.trigger.setAttribute('aria-label',title);
   for(const b of this.panel.children)b.setAttribute('aria-pressed',String(b.dataset.themeOption===choice));
  }
 }
 customElements.define('archive-theme',ThemePicker);
 document.addEventListener('pointerdown',event=>{
  for(const el of document.querySelectorAll('archive-theme'))if(!el.contains(event.target))el.close();
 });
 document.addEventListener('DOMContentLoaded',()=>{
  // The map chooses its language while parsing its inline script.
  const anchor=document.querySelector('header .tools,header #language')||document.querySelector('header .langbar');
  if(anchor)anchor.before(document.createElement('archive-theme'));
 });
})();
