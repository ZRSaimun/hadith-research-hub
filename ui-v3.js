(function(){
  const button=document.querySelector('#lang');
  const languageKey='hadith-hub-language';
  const labels={
    en:{button:'عربي / বাংলা',notice:'English reading mode selected.',english:'English meaning',bangla:'বাংলা অর্থ',use:'How to use it',home:'Home',library:'Reading library',dawah:'Dawah'},
    bn:{button:'العربية / English',notice:'বাংলা পাঠ মোড নির্বাচিত হয়েছে।',english:'ইংরেজি অর্থ',bangla:'বাংলা অর্থ',use:'কীভাবে পড়বেন',home:'হোম',library:'পাঠাগার',dawah:'দাওয়াত'},
    ar:{button:'বাংলা / English',notice:'تم اختيار وضع المصدر العربي. الترجمة الإنجليزية والبنغالية متاحة.',english:'المعنى بالإنجليزية',bangla:'المعنى البنغالي',use:'طريقة القراءة',home:'الرئيسية',library:'المكتبة',dawah:'الدعوة'}
  };
  const applyLanguage=(lang)=>{
    const l=labels[lang]||labels.en;
    document.documentElement.lang=lang==='bn'?'bn':lang==='ar'?'ar':'en';
    document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.body.dataset.language=lang;
    if(button) button.textContent=l.button;
    document.querySelectorAll('.english-text').forEach(el=>el.hidden=lang==='bn');
    document.querySelectorAll('.bangla-text').forEach(el=>el.hidden=lang!=='bn');
    document.querySelectorAll('[data-label="english"]').forEach(el=>el.textContent=l.english);
    document.querySelectorAll('[data-label="bangla"]').forEach(el=>el.textContent=l.bangla);
    document.querySelectorAll('[data-label="use"]').forEach(el=>el.textContent=l.use);
    document.querySelectorAll('[data-nav="home"]').forEach(el=>el.textContent=l.home);
    document.querySelectorAll('[data-nav="library"]').forEach(el=>el.textContent=l.library);
    document.querySelectorAll('[data-nav="dawah"]').forEach(el=>el.textContent=l.dawah);
    let notice=document.querySelector('#languageNotice');
    if(!notice){
      notice=document.createElement('div'); notice.id='languageNotice'; notice.className='status language-notice'; document.body.prepend(notice);
    }
    notice.textContent=l.notice;
    try{localStorage.setItem(languageKey,lang)}catch(_){}
  };
  let current='en';
  try{current=localStorage.getItem(languageKey)||'en'}catch(_){}
  applyLanguage(current);
  if(button){
    button.addEventListener('click',()=>{
      const next=current==='en'?'bn':current==='bn'?'ar':'en';
      current=next; applyLanguage(current);
    });
  }
})();