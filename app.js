const input=document.querySelector('#search');
const button=document.querySelector('#searchBtn');
const langButton=document.querySelector('#lang');
if(button&&input){
 button.addEventListener('click',()=>{
  const value=input.value.trim();
  if(!value){input.focus();return}
  const result=document.querySelector('#searchResult');
  if(result) result.innerHTML='<strong>Search ready:</strong> “'+value.replace(/[<>&]/g,'')+'” — open the Reading Library to browse the verified source cards.';
  document.querySelector('#explore')?.scrollIntoView({behavior:'smooth'});
 });
}
if(langButton){
 langButton.addEventListener('click',()=>{
  const current=document.documentElement.lang||'en';
  const next=current==='en'?'bn':current==='bn'?'ar':'en';
  document.documentElement.lang=next;
  document.documentElement.dir=next==='ar'?'rtl':'ltr';
  langButton.textContent=next==='bn'?'বাংলা':next==='ar'?'العربية':'English';
  let notice=document.querySelector('#languageNotice');
  if(!notice){notice=document.createElement('div');notice.id='languageNotice';notice.className='status';notice.style.margin='12px 6vw';document.querySelector('main')?.prepend(notice)}
  notice.textContent=next==='en'?'English layout selected. Arabic and Bangla source cards are available in the reader.':next==='bn'?'বাংলা মোড নির্বাচিত হয়েছে। পূর্ণ অনুবাদ ধাপে ধাপে যোগ করা হচ্ছে।':'تم اختيار وضع العربية. ستتم إضافة الترجمة الكاملة تدريجياً.';
 });
}