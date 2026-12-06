/* Saytdagi matnli ma'lumotlar (sayyoralar va film tahlili) */
window.IS = window.IS || {};

/* tag: film | sci | unk */
IS.PLANETS = [
  {
    id: 'earth', name: 'Yer', sub: 'Quyosh tizimi · uy', swatch: 'radial-gradient(circle at 35% 35%,#7fc3ff,#1f5fb0 55%,#0b2350)',
    desc: 'Film boshlanadigan sayyora. Kelajakdagi Yerda o‘simlik kasalligi (“blight”) ekinlarni birin-ketin yo‘q qiladi, chang bo‘ronlari kundalik hayotga aylangan.',
    habit: 55, habitNote: 'Hozircha yashash mumkin, lekin filmda qishloq xo‘jaligi inqirozda',
    params: [
      ['Gravitatsiya', '1 g (9,81 m/s²)', 'sci'],
      ['Harorat', 'O‘rtacha ~15 °C; filmda qurg‘oqchilik va chang bo‘ronlari', 'film'],
      ['Atmosfera', 'N₂ ~78%, O₂ ~21%. Filmda kasallik tarqalgani sari kislorod kamayishi aytiladi', 'film'],
      ['Orbita', 'Quyosh atrofida 1 AB, 365,25 kun', 'sci'],
      ['Vaqt kengayishi', '×1 (mos yozuv nuqtasi)', 'sci'],
      ['Ilmiy izoh', 'Real “Dust Bowl” (AQSh, 1930-yillar) chang bo‘ronlari filmga ilhom bergan. Barcha ekinlarni yo‘q qiluvchi yagona kasallik — badiiy taxmin', 'sci']
    ],
    table: ['1 g', '~15 °C', 'N₂/O₂', '×1', '55%']
  },
  {
    id: 'miller', name: 'Miller', sub: 'Gargantua · ISCO yaqinida', swatch: 'radial-gradient(circle at 35% 35%,#9fe3e0,#2a8f9a 55%,#0b3038)',
    desc: 'Butun yuzasi sayoz okean bilan qoplangan sayyora. Ulkan to‘lqinlar va kuchli vaqt sekinlashuvi uni filmning eng mashhur sahnalaridan biriga aylantirgan.',
    habit: 4, habitNote: 'Yashashga yaroqsiz: periodik ulkan to‘lqinlar va kuchli to‘lqin kuchlari',
    params: [
      ['Gravitatsiya', '~1,3 g (Yernikidan 30% kuchli)', 'film'],
      ['Yuza', 'Tizzagacha chuqur okean; ~1 km dan baland to‘lqinlar', 'film'],
      ['To‘lqinlar sababi', 'Sayyora Gargantuaga bir tomoni bilan qaragan va biroz tebranadi — to‘lqin kuchlari okeanni ulkan “bore” to‘lqinlariga aylantiradi (Thorne izohi)', 'sci'],
      ['Harorat', 'Aniq emas; issiqlik manbai — akkretsiya diski', 'unk'],
      ['Atmosfera', 'Ekipaj skafandrda; tarkibi aytilmagan', 'unk'],
      ['Orbita', 'Eng ichki barqaror orbita (ISCO) yaqinida, davri ~1,7 soat (uzoqdan o‘lchanganda)', 'sci'],
      ['Vaqt kengayishi', '1 soat ≈ 7 yil (×~61 000)', 'film'],
      ['Ilmiy izoh', 'Bunday koeffitsient faqat deyarli maksimal aylanuvchi (a/M ≈ 1 − 10⁻¹⁴) qora tuynuk atrofida mumkin. To‘lqin kuchlari sayyorani parchalamasligi uchun Gargantua juda massiv (~10⁸ M☉) bo‘lishi kerak', 'sci']
    ],
    table: ['~1,3 g', 'noma’lum', 'noma’lum', '×~61 000', '4%']
  },
  {
    id: 'mann', name: 'Mann', sub: 'Gargantua · cho‘zilgan orbita', swatch: 'radial-gradient(circle at 35% 35%,#ffffff,#a9c7de 55%,#3a5670)',
    desc: 'Muzlagan bulutlar va muzliklar dunyosi. Doktor Mann bu yerdan “umidli” signallar yuborgan, ammo keyin ma’lumotlar soxtalashtirilgani ma’lum bo‘ladi.',
    habit: 3, habitNote: 'Yashashga yaroqsiz: sirt hayot uchun juda sovuq, atmosferasi nafas olishga yaramaydi',
    params: [
      ['Gravitatsiya', 'Yerga yaqin ko‘rinadi; aniq qiymat yo‘q', 'unk'],
      ['Harorat', 'Juda sovuq: muz bulutlari, muz qoplami', 'film'],
      ['Atmosfera', 'Nafas olishga yaroqsiz — ekipaj doim dubulg‘ada; tarkibi aniq emas (ammiak taxmin qilinadi)', 'unk'],
      ['Orbita', 'Kuchli cho‘zilgan elliptik orbita: goh Gargantuaga yaqinlashadi, goh uzoqlashadi (Thorne talqini)', 'sci'],
      ['Vaqt kengayishi', 'Kichik — sayyora asosan gorizontdan uzoqda', 'sci'],
      ['Syujetdagi roli', 'Mann soxta ma’lumot yuborgan; bu yerda Endurance qismi portlaydi', 'film'],
      ['Ilmiy izoh', 'Havoda “muzlagan bulut” bo‘lishi uchun bulutlar mustahkam muz tuzilmasi bo‘lishi kerak — bu ancha badiiy tasvir', 'sci']
    ],
    table: ['~1 g?', 'juda sovuq', 'yaroqsiz', 'kichik', '3%']
  },
  {
    id: 'edmunds', name: 'Edmunds', sub: 'Gargantua · uzoqroq orbita', swatch: 'radial-gradient(circle at 35% 35%,#f3c896,#b9773f 55%,#4a2a14)',
    desc: 'Toshloq, cho‘lga o‘xshash sayyora. Film oxirida Brand shu yerda koloniya uchun lager quradi — uchta nomzod ichida eng umidlisi bo‘lib chiqadi.',
    habit: 68, habitNote: 'Eng umidli nomzod: filmda dubulg‘asiz nafas olish mumkinligi ko‘rsatiladi',
    params: [
      ['Gravitatsiya', 'Aytilmagan', 'unk'],
      ['Yuza', 'Toshloq, quruq tekisliklar', 'film'],
      ['Atmosfera', 'Film yakunida nafas olsa bo‘ladigan havo borligi ko‘rsatiladi', 'film'],
      ['Harorat', 'Mo‘tadil ko‘rinadi; aniq qiymat yo‘q', 'unk'],
      ['Orbita', 'Gargantuadan ancha uzoqda (taxminiy)', 'sci'],
      ['Vaqt kengayishi', 'Kichik; Brand yetib kelganda Yerda o‘nlab yillar o‘tgan — asosan Gargantua yonidagi manyovr hisobiga', 'sci'],
      ['Ilmiy izoh', 'Qora tuynuk atrofidagi sayyoraga yorug‘lik va issiqlik akkretsiya diskidan kelishi kerak — bu barqaror iqlim uchun muammo (taxminiy baho)', 'sci']
    ],
    table: ['noma’lum', 'mo‘tadil?', 'nafas olsa bo‘ladi', 'kichik', '68%']
  }
];
IS.PLANET_ROWS = ['Gravitatsiya', 'Harorat', 'Atmosfera', 'Vaqt kengayishi', 'Yashashga yaroqlilik (baho)'];

/* Film tahlili: syujet bosqichlari */
IS.TIMELINE = [
  { place: 'Yer', t: 'Chang va kasallik davri', s: 'Kelajakdagi Amerika: o‘simlik kasalligi ekinlarni yo‘q qilmoqda, chang bo‘ronlari muntazam. Sobiq uchuvchi Kuper ferma yuritadi.',
    p: ['Ekologiya', 'Atmosfera kimyosi'], sci: 'Real 1930-yillardagi “Dust Bowl” bo‘ronlari ilhom manbai. Bitta patogen deyarli barcha ekinlarni yo‘q qilishi juda kam ehtimolli, ammo monokultura xavfi haqiqiy muammo.', film: 'Kislorod kamayib, insoniyat “bo‘g‘ilishi” haqidagi g‘oya — dramatik bo‘rttirish.', acc: 3 },
  { place: 'Yer', t: 'Kitob javonidagi “arvoh” va chang chiziqlari', s: 'Merfning xonasida kitoblar tushadi, chang esa polda chiziqlar hosil qiladi — ular ikkilik (binar) kodda koordinatalarni bildiradi.',
    p: ['Gravitatsion anomaliya', 'Ikkilik kod'], sci: 'Gravitatsiya chang zarrachalarini tartiblab qo‘yishi uchun juda kuchli va lokal o‘zgaruvchan maydon kerak. Ikkilik kod orqali ma’lumot uzatish — mantiqan to‘g‘ri g‘oya.', film: 'Bu signal keyinchalik kelajakdan, tesserakt ichidan yuborilgani ma’lum bo‘ladi — vaqt halqasi (badiiy).', acc: 2 },
  { place: 'Yer', t: 'Yashirin NASA va Lazarus missiyalari', s: 'Kuper yashirin NASA bazasini topadi. Saturn yonida chuvalchang teshigi paydo bo‘lgan va 12 nafar tadqiqotchi boshqa galaktikadagi sayyoralarga yuborilgan.',
    p: ['Chuvalchang teshigi', 'Missiya rejalashtirish'], sci: 'Chuvalchang teshiklari umumiy nisbiylik tenglamalarining yechimi sifatida mavjud bo‘lishi mumkin, lekin ochiq turishi uchun “ekzotik materiya” (manfiy energiya zichligi) kerak — hozircha kuzatilmagan.', film: '“Kimlardir” teshikni joylashtirgani — ilmiy jihatdan isbotlanmagan taxmin.', acc: 3 },
  { place: 'Kosmos', t: 'Endurance va Saturnga parvoz', s: 'Ekipaj ko‘p bosqichli raketada uchadi, aylanuvchi Endurance stansiyasiga ulanadi va gibernatsiyada ~2 yil Saturnga yo‘l oladi.',
    p: ['Markazdan qochma “gravitatsiya”', 'Orbital mexanika', 'Gibernatsiya'], sci: 'Aylanuvchi halqa ichida sentripetal tezlanish sun’iy og‘irlik hosil qiladi: a = ω²r. Saturnga ~2 yillik parvoz real kimyoviy dvigatellar uchun ham optimistik, lekin mumkin bo‘lgan tartib.', film: 'Gibernatsiya (uzoq muddatli “uyqu”) hozircha mavjud texnologiya emas.', acc: 4 },
  { place: 'Kosmos', t: 'Chuvalchang teshigidan o‘tish', s: 'Saturn yonida teshik — sfera ko‘rinishida, uning ichida boshqa galaktika yulduzlari linzalangan holda ko‘rinadi.',
    p: ['Gravitatsion linzalanish', 'Morris–Thorne metrikasi'], sci: 'Teshik 3D fazoda sfera ko‘rinishida bo‘lishi — to‘g‘ri tasvir; uning vizuallari Thorne tenglamalari asosida hisoblangan. Ichidan o‘tishda tortish kuchlari kichik bo‘lishi uchun teshik katta bo‘lishi kerak.', film: 'Teshik ichidagi notekis “silkinish” — dramatik qo‘shimcha.', acc: 4 },
  { place: 'Gargantua', t: 'Miller sayyorasi', s: 'Okean sayyorasiga qo‘nish. Ekipaj ulkan to‘lqinlarga duch keladi va bir necha soat ichida Yerda 23 yildan ortiq vaqt o‘tadi.',
    p: ['Gravitatsion vaqt sekinlashuvi', 'To‘lqin kuchlari', 'Kerr metrikasi'], sci: '1 soat = 7 yil koeffitsienti deyarli ekstremal Kerr qora tuynugi (a/M ≈ 1 − 10⁻¹⁴) atrofidagi ISCO orbitasida mumkin. Ulkan to‘lqinlar sayyora tebranishi bilan izohlanadi.', film: 'Bunday orbitada akkretsiya diskining nurlanishi va to‘lqin kuchlari hayot uchun keskin muammo — film buni chetlab o‘tadi.', acc: 4 },
  { place: 'Gargantua', t: '23 yillik xabarlar', s: 'Endurance’da qolgan Romilli uchun 23 yil o‘tgan. Kuper Yerdan kelgan yillar davomidagi video xabarlarni ko‘radi.',
    p: ['Vaqt kengayishi', 'Signal kechikishi'], sci: 'Orbitada qolgan kuzatuvchi sayyoradan uzoqroq — uning soati tezroq yuradi. Xabarlar chuvalchang teshigi orqali bir tomonlama kelishi — mantiqan izchil.', film: 'Xabarlar teshik orqali qanday uzatilgani aniq ko‘rsatilmaydi.', acc: 4 },
  { place: 'Gargantua', t: 'Mann sayyorasi', s: 'Muz sayyorasida doktor Mann topiladi. U ma’lumotlarni soxtalashtirgani ochiladi; ulanish urinishida Endurance qismi portlaydi.',
    p: ['Vakuumdagi portlash', 'Insonning qaror qabul qilishi'], sci: 'Kosmosda tovush tarqalmaydi — film portlash sahnalarida ham tovushni o‘chirib, buni to‘g‘ri ko‘rsatadi.', film: 'Muzlagan bulutlar tuzilishi — badiiy.', acc: 3 },
  { place: 'Gargantua', t: 'Aylanayotgan stansiyaga ulanish', s: 'Kuper tez aylanayotgan Endurance bilan aylanishini tenglashtirib, ulanishni amalga oshiradi.',
    p: ['Burchak tezligi', 'Sun’iy og‘irlik', 'Inersiya'], sci: 'Ulanish uchun kema stansiya bilan bir xil o‘q atrofida, bir xil burchak tezligida aylanishi kerak — g‘oya to‘g‘ri. Ekipajga ta’sir etuvchi katta g-yuklama ham haqiqatga yaqin.', film: 'Inson chidashi mumkin bo‘lgan aylanish tezligi chegarasi va manyovr aniqligi — dramatik.', acc: 4 },
  { place: 'Gargantua', t: 'Gargantua atrofida gravitatsion manyovr', s: 'Yonilg‘i yetishmagani sababli kema Gargantua yonidan “otilib” o‘tadi. Kuper va TARS kemadan ajralib, Brandni Edmunds tomon yuboradi.',
    p: ['Gravitatsion manyovr', 'Oberth effekti', 'Vaqt kengayishi'], sci: 'Massiv jism yonidan o‘tish orqali yo‘nalish va tezlikni o‘zgartirish — real usul (Voyager, Cassini). Gorizont yonida bo‘lish yana ~51 yillik vaqt yo‘qotishiga olib keladi.', film: 'Qora tuynukning o‘zidan “tortib otish” uchun boshqa jism bilan uch-jismli o‘zaro ta’sir kerak; Thorne kitobida buni oraliq massali qora tuynuk bilan izohlaydi (taxminiy).', acc: 3 },
  { place: 'Gargantua', t: 'Gorizontdan o‘tish va tesserakt', s: 'Kuper Gargantuaga tushadi va Merfning xonasini turli vaqt lahzalaridan ko‘rsatuvchi besh o‘lchamli tuzilma — tesseraktga tushadi.',
    p: ['Hodisalar gorizonti', 'Spagettifikatsiya', 'Yuqori o‘lchamlar (bulk)'], sci: 'O‘ta massiv qora tuynukda gorizontdagi to‘lqin kuchlari kichik — inson gorizontdan sezmasdan o‘tishi mumkin. Ichkarida nima bo‘lishi — kvant gravitatsiya nazariyasisiz noma’lum.', film: 'Tesserakt va vaqtni “fazo” kabi ko‘rish — ilmiy fantastika; brane-dunyo g‘oyalaridan ilhomlangan spekulyatsiya.', acc: 1 },
  { place: 'Yer', t: 'Kvant ma’lumot va soat strelkasi', s: 'TARS singulyarlikdan “kvant ma’lumot” yig‘adi; Kuper uni gravitatsiya orqali soat strelkasiga Morze kodi bilan yozadi. Katta Merf tenglamani yechadi.',
    p: ['Gravitatsiya — o‘lchamlararo kuch', 'Kvant gravitatsiya', 'Morze kodi'], sci: 'Gravitatsiyaning qo‘shimcha o‘lchamlarga “sizib chiqishi” — ba’zi nazariyalarda (masalan, Randall–Sundrum) muhokama qilinadi. Gravitatsiyani kvant nazariya bilan birlashtirish fizikaning hal qilinmagan muammosi.', film: 'Singulyarlikdan ma’lumot olish va uni uzatish — to‘liq badiiy.', acc: 1 },
  { place: 'Kosmos', t: 'Kuper stansiyasi va yakun', s: 'Kuper Saturn yonidagi aylanuvchi koloniyada uyg‘onadi. Yer vaqti bo‘yicha o‘ttiz yildan ko‘proq farq bilan, keksa Merf bilan uchrashadi va Brand tomon yo‘lga chiqadi.',
    p: ['Silindrik koloniya', 'Egizaklar paradoksi'], sci: 'Ichki yuzasi yashash joyi bo‘lgan aylanuvchi silindr (O‘Nil koloniyasi g‘oyasi) — fizik jihatdan to‘g‘ri sun’iy og‘irlik usuli. Ota farzandidan yosh qolishi — vaqt kengayishining to‘g‘ri oqibati.', film: 'Koloniyani Yerdan ko‘tarish uchun “gravitatsiyani boshqarish” — badiiy.', acc: 3 }
];
