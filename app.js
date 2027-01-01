const input=document.querySelector('#search');
const button=document.querySelector('#searchBtn');
const result=document.querySelector('#searchResult');
const resultSection=document.querySelector('#searchResults');
const resultList=document.querySelector('#searchResultsList');
const escapeHtml=(value)=>String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
let searchRecords=[];
const folderFor=(record)=>record.category==='Family Gathering'?'family':record.category==='Du\'a'?'dua':'after-salah';
const runSearch=async()=>{
  const value=input?.value.trim()||'';
  if(!value){input?.focus();return}
  if(!searchRecords.length){
    try{const response=await fetch('data/reading-library-v1.json',{cache:'no-store'}); if(response.ok) searchRecords=await response.json()}catch(_){}
  }
  const q=value.toLowerCase();
  const matches=searchRecords.filter(r=>[r.collection,r.reference,r.category,r.theme,r.arabic,r.transliteration,r.english,r.bangla,r.practice].filter(Boolean).join(' ').toLowerCase().includes(q)).slice(0,12);
  if(result){
    result.innerHTML=matches.length?'<strong>'+matches.length+' result'+(matches.length===1?'':'s')+' found</strong> for “'+escapeHtml(value)+'”.':'<strong>No matching source card found.</strong> Try “Salah”, “family”, “travel” or a collection name.';
  }
  if(resultList){
    resultList.innerHTML=matches.map(r=>'<a class="search-result-card" href="reading.html?folder='+folderFor(r)+'"><strong>'+escapeHtml(r.collection)+' · '+escapeHtml(r.reference)+'</strong><span>'+escapeHtml(r.theme||r.category)+'</span><p>'+escapeHtml(r.english||r.bangla||'Source card available')+'</p><em>Open reading card →</em></a>').join('');
    resultSection.hidden=false;
  }
  resultSection?.scrollIntoView({behavior:'smooth',block:'start'});
};
if(button&&input){button.addEventListener('click',runSearch);input.addEventListener('keydown',(event)=>{if(event.key==='Enter')runSearch()})}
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