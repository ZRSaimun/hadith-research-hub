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