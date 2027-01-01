const fallbackReadings = [
  {"id":"after-salah-001","collection":"Sahih Muslim","reference":"591","category":"After Salah","theme":"Dhikr","arabic":"اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالإِكْرَامِ","transliteration":"Allahumma antas-salamu wa minkas-salam, tabarakta ya dhal-jalali wal-ikram.","english":"O Allah, You are Peace and from You is peace. Blessed are You, O Possessor of Majesty and Honour.","bangla":"হে আল্লাহ, আপনিই শান্তি এবং আপনার কাছ থেকেই শান্তি। হে মহিমা ও সম্মানের অধিকারী, আপনি বরকতময়।","practice":"After the obligatory prayer, seek forgiveness three times, then recite this dhikr.","status":"Source identified; final edition check is still required."},
  {"id":"after-salah-002","collection":"Sahih al-Bukhari","reference":"844","category":"After Salah","theme":"Tawhid and Dhikr","arabic":"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ","transliteration":"La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa ala kulli shay'in qadir.","english":"There is no deity except Allah alone, without partner. To Him belongs the dominion and to Him belongs praise, and He has power over everything.","bangla":"আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরিক নেই। রাজত্ব তাঁরই, প্রশংসা তাঁরই এবং তিনি সবকিছুর উপর ক্ষমতাবান।","practice":"A dhikr reported after each obligatory prayer, with additional wording recorded in the source.","status":"Source identified; parallel and edition check is pending."},
  {"id":"after-salah-003","collection":"Sahih Muslim","reference":"597","category":"After Salah","theme":"Tasbih","arabic":"سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ","transliteration":"Subhanallah, alhamdulillah, Allahu akbar.","english":"Glory be to Allah, praise belongs to Allah, and Allah is the Greatest.","bangla":"আল্লাহ পবিত্র, সমস্ত প্রশংসা আল্লাহর এবং আল্লাহ সর্বশ্রেষ্ঠ।","practice":"The reported counting forms will be shown separately with the exact Muslim narration.","status":"Source identified; exact variant and numbering check is pending."},
  {"id":"after-salah-004","collection":"Abu Dawud","reference":"1523","category":"After Salah","theme":"Du'a","arabic":"اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ","transliteration":"Allahumma a'inni ala dhikrika wa shukrika wa husni ibadatik.","english":"O Allah, help me to remember You, to be grateful to You and to worship You well.","bangla":"হে আল্লাহ, আপনার জিকির, আপনার কৃতজ্ঞতা এবং সুন্দরভাবে আপনার ইবাদত করতে আমাকে সাহায্য করুন।","practice":"A short Du'a to include in the After Salah folder.","status":"Source identified; grading and parallel references will be displayed."},
  {"id":"family-001","collection":"Sahih al-Bukhari","reference":"6008","category":"Family Gathering","theme":"Teaching the family","english":"Return to your families and teach them, order them to do good deeds, and pray as you have seen me praying.","bangla":"তোমরা তোমাদের পরিবারের কাছে ফিরে যাও, তাদের শিক্ষা দাও, ভালো কাজের নির্দেশ দাও এবং আমাকে যেভাবে নামাজ পড়তে দেখেছ সেভাবে নামাজ পড়ো।","practice":"Opening Hadith for a family ta'lim session.","status":"Source identified; full Arabic chain and parallel occurrences are pending."},
  {"id":"family-002","collection":"Sahih al-Bukhari","reference":"5027","category":"Family Gathering","theme":"Qur'an and teaching","arabic":"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ","transliteration":"Khairukum man ta'allama al-Qur'ana wa allamahu.","english":"The best among you are those who learn the Qur'an and teach it.","bangla":"তোমাদের মধ্যে সর্বোত্তম সে, যে কুরআন শেখে এবং শেখায়।","practice":"Use for a short family lesson about learning and teaching.","status":"Source identified; translation review is pending."},
  {"id":"family-003","collection":"Sahih Muslim","reference":"2699a","category":"Family Gathering","theme":"Gathering for learning and remembrance","english":"People who assemble in a house of Allah, recite the Book of Allah and learn and teach it among themselves receive tranquillity, mercy and the surrounding of angels.","bangla":"যারা আল্লাহর ঘরসমূহের কোনো ঘরে একত্র হয়ে আল্লাহর কিতাব তিলাওয়াত করে এবং পরস্পর শেখে ও শেখায়, তাদের উপর প্রশান্তি নাজিল হয়, রহমত তাদের ঢেকে নেয় এবং ফেরেশতারা তাদের ঘিরে রাখে।","practice":"Use as the introduction to a family or group reading.","status":"Source identified; exact wording should be checked against the selected edition."},
  {"id":"dua-travel-001","collection":"Jami at-Tirmidhi","reference":"3447","category":"Du'a","theme":"Travel","arabic":"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ","transliteration":"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun.","english":"Glory be to the One Who has subjected this for us, as we could not have done so ourselves, and surely to our Lord we will return.","bangla":"পবিত্র সেই সত্তা, যিনি এটিকে আমাদের অধীন করে দিয়েছেন, অথচ আমরা নিজেরা তা করতে সক্ষম ছিলাম না। আর নিশ্চয়ই আমরা আমাদের প্রতিপালকের কাছেই ফিরে যাব।","practice":"Open the full travel Du'a, including the request for righteousness, ease and protection for the family.","status":"Source identified; full Arabic and parallel references are pending."}
];
const descriptions = {
  "fajr":"General post-obligatory-prayer readings for Fajr. Prayer-specific research is being added separately.",
  "dhuhr":"General post-obligatory-prayer readings for Dhuhr. Prayer-specific research is being added separately.",
  "asr":"General post-obligatory-prayer readings for Asr. Prayer-specific research is being added separately.",
  "isha":"General post-obligatory-prayer readings for Isha. Prayer-specific research is being added separately.",
  "maghrib":"Start with the established post-prayer dhikr, then read the short Hadith and Du'a cards. These are not claimed to be Maghrib-only unless the source explicitly says so.",
  "after-salah":"Short, source-linked adhkar and Du'a to read after the obligatory prayer.",
  "family":"Short readings for a family ta'lim circle, teaching and remembrance.",
  "dua":"Daily supplications, beginning with the travel Du'a."
};
const params = new URLSearchParams(window.location.search);
const folder = params.get("folder") || "after-salah";
const title = document.getElementById("title");
const intro = document.getElementById("intro");
const cards = document.getElementById("cards");
const names = {"after-salah":"After Salah","fajr":"After Fajr","dhuhr":"After Dhuhr","asr":"After Asr","maghrib":"After Maghrib Salah","isha":"After Isha","family":"Family Gathering","dua":"Du'a Library"};
title.textContent = names[folder] || "Reading folder";
intro.textContent = descriptions[folder] || descriptions["after-salah"];
document.querySelectorAll("[data-folder]").forEach(a => {
  if (a.dataset.folder === folder) a.classList.add("active");
});
const prayerGuidance = {
  fajr: '<div class="empty"><strong>Prayer-specific guidance:</strong> Pray the two brief Sunnah rakahs before the obligatory Fajr prayer. They are described as better than the world and what it contains. <a href="https://sunnah.com/muslim:725a" target="_blank" rel="noopener">Sahih Muslim 725a</a></div>',
  dhuhr: '<div class="empty"><strong>Prayer-specific guidance:</strong> The Prophet ﷺ is reported to have prayed Sunnah rakahs before and after Dhuhr. The exact number has more than one report, so variants will be displayed separately rather than forcing one format. <a href="https://sunnah.com/bukhari:937" target="_blank" rel="noopener">Sahih al-Bukhari 937</a> · <a href="https://sunnah.com/tirmidhi:598" target="_blank" rel="noopener">Jami at-Tirmidhi 598</a></div>',
  asr: '<div class="empty"><strong>Prayer-specific guidance:</strong> Protect the Asr prayer. Do not present an optional prayer after Asr as a routine Sunnah, because the Prophet ﷺ prohibited prayer after Asr until sunset, with details to be studied separately. <a href="https://sunnah.com/bukhari:586" target="_blank" rel="noopener">Sahih al-Bukhari 586</a></div>',
  maghrib: '<div class="empty"><strong>Prayer-specific guidance:</strong> Two Sunnah rakahs after Maghrib are reported, and the Prophet ﷺ prayed them at home in the cited narration. Read the general post-prayer dhikr below as well. <a href="https://sunnah.com/bukhari:937" target="_blank" rel="noopener">Sahih al-Bukhari 937</a></div>',
  isha: '<div class="empty"><strong>Prayer-specific guidance:</strong> Two Sunnah rakahs after Isha are reported. Witr is a separate night prayer and will have its own verified section. <a href="https://sunnah.com/bukhari:937" target="_blank" rel="noopener">Sahih al-Bukhari 937</a></div>'
};
function card(r) {
  return `<article class="hadith-card">
    <div class="meta"><span>${r.collection}</span><span>Hadith ${r.reference}</span><span>${r.theme}</span></div>
    ${r.arabic ? `<div class="arabic" lang="ar">${r.arabic}</div>` : ""}
    ${r.transliteration ? `<p class="translit">${r.transliteration}</p>` : ""}
    <div class="translation"><h3 data-label="english">English meaning</h3><p class="english-text">${r.english}</p><h3 data-label="bangla">বাংলা অর্থ</h3><p class="bangla-text" lang="bn">${r.bangla}</p><h3 data-label="use">How to use it</h3><p>${r.practice}</p></div>
    <div class="source"><strong>Reference:</strong> ${r.collection}, no. ${r.reference}</div>
    <p class="status">Research status: ${r.status}</p>
  </article>`;
}
async function load() {
  let records = fallbackReadings;
  try {
    const response = await fetch("data/reading-library-v1.json", {cache:"no-store"});
    if (response.ok) records = await response.json();
  } catch (error) {}
  const selected = records.filter(r => {
    if (["after-salah","fajr","dhuhr","asr","maghrib","isha"].includes(folder)) return r.category === "After Salah";
    if (folder === "family") return r.category === "Family Gathering";
    return r.category === "Du'a";
  });
  cards.innerHTML = (prayerGuidance[folder] || '') + (selected.length ? selected.map(card).join('') : '<p class="empty">No readings are published in this folder yet.</p>');
}
load();