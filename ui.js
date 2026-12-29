(function(){
  const button=document.querySelector('#lang');
  if(!button)return;
  button.addEventListener('click',function(){
    const current=document.documentElement.lang||'en';
    const next=current==='en'?'bn':current==='bn'?'ar':'en';
    document.documentElement.lang=next;
    document.documentElement.dir=next==='ar'?'rtl':'ltr';
    button.textContent=next==='bn'?'বাংলা':next==='ar'?'العربية':'English';
    let notice=document.querySelector('#languageNotice');
    if(!notice){
      notice=document.createElement('div');
      notice.id='languageNotice';
      notice.className='status';
      notice.style.margin='12px 6vw';
      document.body.prepend(notice);
    }
    notice.textContent=next==='en'?'English layout selected. Arabic and Bangla source cards remain available.':next==='bn'?'বাংলা মোড নির্বাচিত হয়েছে। পূর্ণ অনুবাদ ধাপে ধাপে যোগ করা হচ্ছে।':'تم اختيار وضع العربية. ستتم إضافة الترجمة الكاملة تدريجياً.';
  });
})();