const input=document.querySelector('#search');
const button=document.querySelector('#searchBtn');
if(button&&input){
 button.addEventListener('click',()=>{
  const value=input.value.trim();
  if(!value){input.focus();return}
  const result=document.querySelector('#searchResult');
  if(result) result.innerHTML='<strong>Search ready:</strong> “'+value.replace(/[<>&]/g,'')+'” — open the Reading Library to browse the verified source cards.';
  document.querySelector('#explore')?.scrollIntoView({behavior:'smooth'});
 });
}
const heritageButtons=[...document.querySelectorAll('[data-heritage]')];
const heritageKey='hadith-hub-heritage';
const applyHeritage=(mode)=>{
 document.body.dataset.heritage=mode;
 heritageButtons.forEach(btn=>btn.classList.toggle('is-active',btn.dataset.heritage===mode));
 try{localStorage.setItem(heritageKey,mode)}catch(_){}
};
if(heritageButtons.length){
 let saved='makkah';
 try{saved=localStorage.getItem(heritageKey)||saved}catch(_){}
 applyHeritage(saved);
 heritageButtons.forEach(btn=>btn.addEventListener('click',()=>applyHeritage(btn.dataset.heritage)));
}
