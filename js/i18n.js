/* =====================================================================
   LUKAUTO — LT / RU switcher
   Text lives here keyed by data-i18n; choice persists in localStorage.
   ===================================================================== */
(function () {
  'use strict';

  var DICT = {
    lt: {
      'meta.title': 'Lukauto — Autoservisas Vilniuje | Remontas be spėlionių',
      'skip': 'Pereiti prie turinio',

      'nav.services': 'Paslaugos',
      'nav.why': 'Kodėl mes',
      'nav.find': 'Kaip rasti',
      'nav.faq': 'D.U.K.',
      'nav.cta': 'Registruoti remontą',

      'hero.eyebrow': 'Autoservisas Vilniuje · nuo 2025',
      'hero.title1': 'Automobilio remontas',
      'hero.title2': 'be spėlionių.',
      'hero.lead': 'Kompiuterinė diagnostika, remontas ir techninė priežiūra vienoje vietoje. Prieš darbus tiksliai pasakome, kas negerai ir kiek tai kainuos — jokių netikėtų sąskaitų.',
      'hero.cta1': 'Registruoti remontą',
      'hero.cta2': 'Mūsų paslaugos',
      'hero.metaAddr': 'Adresas',
      'hero.metaAddrV': 'Kareivių g. 7A, Vilnius',
      'hero.metaHours': 'Darbo laikas',
      'hero.metaHoursV': 'I–V 8:00–18:00 · VI 9:00–14:00',

      'call.label': 'Skambinkite — atsakome iš karto',
      'call.btn': 'Skambinti dabar',
      'call.f1k': 'Diagnostika', 'call.f1v': 'Tą pačią dieną',
      'call.f2k': 'Sąmata', 'call.f2v': 'Prieš pradedant darbus',
      'call.f3k': 'Garantija', 'call.f3v': 'Atliktiems darbams',
      'hero.cue': 'Slinkite žemyn',

      'svc.kicker': 'Paslaugos',
      'svc.title': 'Ką sutvarkome',
      'svc.sub': 'Nuo klaidos nuskaitymo iki kapitalinio remonto. Nežinote, kur bėda? Pradedame nuo diagnostikos ir tik tada siūlome sprendimą.',
      'svc.1t': 'Kompiuterinė diagnostika', 'svc.1p': 'Klaidų nuskaitymas ir tikslus gedimo nustatymas prieš bet kokį remontą.', 'svc.1pr': 'Nuo diagnostikos',
      'svc.2t': 'Variklio remontas', 'svc.2p': 'Nuo smulkių gedimų ir tarpinių iki sudėtingesnio variklio remonto.', 'svc.2pr': 'Pagal automobilį',
      'svc.3t': 'Važiuoklė ir pakaba', 'svc.3p': 'Vairo traukės, guoliai, amortizatoriai, silentblokai — tvirta ir tyli važiuoklė.', 'svc.3pr': 'Pagal automobilį',
      'svc.4t': 'Stabdžių sistema', 'svc.4p': 'Kaladėlių ir diskų keitimas, stabdžių skysčio keitimas, gedimų šalinimas.', 'svc.4pr': 'Pagal automobilį',
      'svc.5t': 'Tepalų ir filtrų keitimas', 'svc.5p': 'Variklio alyva, oro, salono ir kuro filtrai — reguliari priežiūra pagal grafiką.', 'svc.5pr': 'Fiksuota kaina',
      'svc.6t': 'Paruošimas techninei apžiūrai', 'svc.6p': 'Patikra ir gedimų šalinimas, kad TA praeitumėte iš pirmo karto.', 'svc.6pr': 'Patikra + remontas',
      'svc.foot': 'Nematote, ko ieškote? Aptarnaujame daugumą lengvųjų automobilių — <a href="tel:+37060222270">paskambinkite +370 602 22270</a> ir pasakykite, kas negerai.',

      'why.kicker': 'Kodėl Lukauto',
      'why.title1': 'Naujas servisas.',
      'why.title2': 'Senas požiūris į darbą.',
      'why.lead': 'Esame jaunas autoservisas Vilniuje — todėl kiekvienas klientas mums svarbus. Dirbame taip, kaip patys norėtume, kad būtų sutvarkytas mūsų automobilis.',
      'why.1t': 'Aiški diagnozė ir sąmata', 'why.1p': 'Pirma nustatome tikrąją priežastį ir pateikiame sąmatą. Darbus pradedame tik jums sutikus.',
      'why.2t': 'Sąžininga kaina', 'why.2p': 'Mokate už realiai atliktus darbus ir dalis. Be primestų paslaugų ir paslėptų mokesčių.',
      'why.3t': 'Individualus dėmesys', 'why.3p': 'Ne konvejeris. Įsiklausome į problemą, paaiškiname suprantamai ir laikomės termino.',
      'why.4t': 'Garantija darbams', 'why.4p': 'Atsakome už tai, ką padarome — atliktiems darbams suteikiame garantiją.',

      'flow.kicker': 'Kaip vyksta',
      'flow.title': 'Trys žingsniai iki sutvarkyto automobilio',
      'flow.sub': 'Paprastas ir skaidrus procesas — nuo pirmo skambučio iki rakto atidavimo.',
      'flow.1t': 'Skambutis arba registracija', 'flow.1p': 'Paskambinate arba užpildote formą. Sutariame patogų laiką — be ilgo laukimo.',
      'flow.2t': 'Diagnostika ir sąmata', 'flow.2p': 'Nustatome gedimą, paaiškiname priežastį ir pateikiame aiškią darbų sąmatą.',
      'flow.3t': 'Remontas su garantija', 'flow.3p': 'Sutvarkome sutartu laiku ir grąžiname automobilį su garantija atliktiems darbams.',

      'find.kicker': 'Kaip mus rasti',
      'find.title': 'Kareivių g. 7A, Vilnius',
      'find.sub': 'Patogiai pasieksite centrinėje Vilniaus dalyje. Dėl automobilio palikimo susitarkime iš anksto telefonu.',
      'find.addr': 'Adresas', 'find.addrV': 'Kareivių g. 7A-302, LT-09108 Vilnius',
      'find.phone': 'Telefonas',
      'find.email': 'El. paštas',
      'find.hoursK': 'Darbo laikas',
      'find.hoursV': 'Pirmadienis–Penktadienis · 8:00–18:00<br>Šeštadienis · 9:00–14:00<br>Sekmadienis · nedirbame',
      'find.pinAddr': 'Kareivių g. 7A, Vilnius',
      'find.pinCta': 'Atidaryti žemėlapyje →',

      'faq.kicker': 'D.U.K.',
      'faq.title': 'Dažni klausimai',
      'faq.sub': 'Neradote atsakymo? <a href="tel:+37060222270">Paskambinkite</a> — mielai atsakysime.',
      'faq.1q': 'Kokius automobilius aptarnaujate?', 'faq.1a': 'Aptarnaujame daugumą lengvųjų automobilių — benzininius ir dyzelinius. Dėl konkretaus modelio ar sunkesnės technikos paskambinkite ir pasitikslinkite.',
      'faq.2q': 'Ar reikia iš anksto registruotis?', 'faq.2a': 'Rekomenduojame registruotis telefonu arba užpildyti formą — taip garantuojame jums patogų laiką ir greitesnį aptarnavimą. Skubiu atveju tiesiog skambinkite.',
      'faq.3q': 'Ar sužinosiu kainą iš anksto?', 'faq.3a': 'Taip. Po diagnostikos pateikiame aiškią darbų ir dalių sąmatą, o remontą pradedame tik jums sutikus. Jokių netikėtų sąskaitų.',
      'faq.4q': 'Kiek trunka remontas?', 'faq.4a': 'Priklauso nuo darbų. Diagnostiką ir smulkius darbus dažnai atliekame tą pačią dieną; sudėtingesnį remontą suderiname iš anksto pagal sąmatą.',
      'faq.5q': 'Ar suteikiate garantiją?', 'faq.5a': 'Taip, atliktiems darbams suteikiame garantiją. Konkretų terminą aptariame priimdami automobilį, atsižvelgdami į darbų ir dalių pobūdį.',
      'faq.6q': 'Ar galiu palikti automobilį visai dienai?', 'faq.6a': 'Taip, jei to reikia darbams. Susitarkite iš anksto telefonu — pasakysime patogiausią laiką automobiliui palikti ir atsiimti.',

      'contact.kicker': 'Registracija',
      'contact.title': 'Registruokite automobilį remontui',
      'contact.sub': 'Užpildykite formą — susisieksime ir suderinsime patogų laiką. Reikia greičiau? Tiesiog skambinkite.',
      'contact.phoneK': 'Skambinkite',
      'contact.review': 'Esame naujas servisas ir renkame pirmuosius atsiliepimus. Jei liksite patenkinti — įvertinkite mus <strong>Google žemėlapiuose</strong>. Tai padeda kitiems Vilniaus vairuotojams.',

      'form.name': 'Vardas *', 'form.namePh': 'Jūsų vardas',
      'form.phone': 'Telefonas *',
      'form.car': 'Automobilis', 'form.carPh': 'Markė, modelis, metai (pvz. VW Passat, 2015)',
      'form.service': 'Paslauga',
      'form.opt1': 'Kompiuterinė diagnostika', 'form.opt2': 'Variklio remontas', 'form.opt3': 'Važiuoklė ir pakaba',
      'form.opt4': 'Stabdžių sistema', 'form.opt5': 'Tepalų / filtrų keitimas', 'form.opt6': 'Paruošimas techninei apžiūrai', 'form.opt7': 'Kita / nesu tikras',
      'form.msg': 'Kas negerai?', 'form.msgPh': 'Trumpai aprašykite gedimą ar pageidavimą',
      'form.submit': 'Siųsti užklausą',
      'form.note': 'Paspaudę „Siųsti", susisieksite su mumis el. paštu <strong>lukauto78@gmail.com</strong>. Atsakysime kuo greičiau.',
      'form.errMsg': 'Įrašykite vardą ir teisingą telefono numerį.',
      'form.sending': 'Siunčiama…',
      'form.okMailto': 'Atidarėme el. laišką — paspauskite „Siųsti". Arba tiesiog skambinkite +370 602 22270.',
      'form.okSent': 'Ačiū! Gavome užklausą ir netrukus su jumis susisieksime.',
      'form.failSend': 'Nepavyko išsiųsti. Paskambinkite +370 602 22270.',

      'footer.tag': 'Automobilių remontas ir techninė priežiūra Vilniuje.',
      'footer.reg': 'Registracija',
      'footer.addr': 'Kareivių g. 7A, Vilnius',
      'footer.legal': '© <span id="year">2026</span> Lukauto, MB · Įmonės kodas 307085604 · PVM LT100019660210',
      'footer.addr2': 'Kareivių g. 7A-302, LT-09108 Vilnius',

      'bar.call': 'Skambinti',
      'bar.reg': 'Registruoti remontą'
    },

    ru: {
      'meta.title': 'Lukauto — Автосервис в Вильнюсе | Ремонт без догадок',
      'skip': 'Перейти к содержанию',

      'nav.services': 'Услуги',
      'nav.why': 'Почему мы',
      'nav.find': 'Как найти',
      'nav.faq': 'Вопросы',
      'nav.cta': 'Записаться на ремонт',

      'hero.eyebrow': 'Автосервис в Вильнюсе · с 2025',
      'hero.title1': 'Ремонт автомобиля',
      'hero.title2': 'без догадок.',
      'hero.lead': 'Компьютерная диагностика, ремонт и техобслуживание в одном месте. Перед работой точно скажем, что не так и сколько это будет стоить — никаких неожиданных счетов.',
      'hero.cta1': 'Записаться на ремонт',
      'hero.cta2': 'Наши услуги',
      'hero.metaAddr': 'Адрес',
      'hero.metaAddrV': 'ул. Kareivių 7A, Вильнюс',
      'hero.metaHours': 'Часы работы',
      'hero.metaHoursV': 'Пн–Пт 8:00–18:00 · Сб 9:00–14:00',

      'call.label': 'Звоните — ответим сразу',
      'call.btn': 'Позвонить сейчас',
      'call.f1k': 'Диагностика', 'call.f1v': 'В тот же день',
      'call.f2k': 'Смета', 'call.f2v': 'До начала работ',
      'call.f3k': 'Гарантия', 'call.f3v': 'На выполненные работы',
      'hero.cue': 'Листайте вниз',

      'svc.kicker': 'Услуги',
      'svc.title': 'Что мы чиним',
      'svc.sub': 'От считывания ошибок до капитального ремонта. Не знаете, где проблема? Начинаем с диагностики и только потом предлагаем решение.',
      'svc.1t': 'Компьютерная диагностика', 'svc.1p': 'Считывание ошибок и точное определение неисправности перед любым ремонтом.', 'svc.1pr': 'С диагностики',
      'svc.2t': 'Ремонт двигателя', 'svc.2p': 'От мелких неисправностей и прокладок до сложного ремонта двигателя.', 'svc.2pr': 'По автомобилю',
      'svc.3t': 'Ходовая и подвеска', 'svc.3p': 'Рулевые тяги, подшипники, амортизаторы, сайлентблоки — крепкая и тихая ходовая.', 'svc.3pr': 'По автомобилю',
      'svc.4t': 'Тормозная система', 'svc.4p': 'Замена колодок и дисков, замена тормозной жидкости, устранение неисправностей.', 'svc.4pr': 'По автомобилю',
      'svc.5t': 'Замена масла и фильтров', 'svc.5p': 'Моторное масло, воздушный, салонный и топливный фильтры — регулярное ТО по графику.', 'svc.5pr': 'Фикс. цена',
      'svc.6t': 'Подготовка к техосмотру', 'svc.6p': 'Проверка и устранение неисправностей, чтобы пройти техосмотр с первого раза.', 'svc.6pr': 'Проверка + ремонт',
      'svc.foot': 'Не нашли, что искали? Обслуживаем большинство легковых авто — <a href="tel:+37060222270">позвоните +370 602 22270</a> и расскажите, что не так.',

      'why.kicker': 'Почему Lukauto',
      'why.title1': 'Новый сервис.',
      'why.title2': 'Старый подход к работе.',
      'why.lead': 'Мы молодой автосервис в Вильнюсе — поэтому каждый клиент нам важен. Работаем так, как хотели бы, чтобы починили наш собственный автомобиль.',
      'why.1t': 'Чёткий диагноз и смета', 'why.1p': 'Сначала находим настоящую причину и даём смету. Работы начинаем только с вашего согласия.',
      'why.2t': 'Честная цена', 'why.2p': 'Платите за реально выполненные работы и детали. Без навязанных услуг и скрытых платежей.',
      'why.3t': 'Индивидуальный подход', 'why.3p': 'Не конвейер. Вникаем в проблему, объясняем понятно и соблюдаем сроки.',
      'why.4t': 'Гарантия на работы', 'why.4p': 'Отвечаем за то, что делаем — на выполненные работы даём гарантию.',

      'flow.kicker': 'Как это происходит',
      'flow.title': 'Три шага до исправного автомобиля',
      'flow.sub': 'Простой и прозрачный процесс — от первого звонка до выдачи ключей.',
      'flow.1t': 'Звонок или запись', 'flow.1p': 'Звоните или заполняете форму. Согласуем удобное время — без долгого ожидания.',
      'flow.2t': 'Диагностика и смета', 'flow.2p': 'Находим неисправность, объясняем причину и даём чёткую смету работ.',
      'flow.3t': 'Ремонт с гарантией', 'flow.3p': 'Чиним в оговорённый срок и возвращаем автомобиль с гарантией на работы.',

      'find.kicker': 'Как нас найти',
      'find.title': 'ул. Kareivių 7A, Вильнюс',
      'find.sub': 'Удобно добраться в центральной части Вильнюса. Об оставлении автомобиля договоримся заранее по телефону.',
      'find.addr': 'Адрес', 'find.addrV': 'ул. Kareivių 7A-302, LT-09108 Вильнюс',
      'find.phone': 'Телефон',
      'find.email': 'Эл. почта',
      'find.hoursK': 'Часы работы',
      'find.hoursV': 'Понедельник–Пятница · 8:00–18:00<br>Суббота · 9:00–14:00<br>Воскресенье · выходной',
      'find.pinAddr': 'ул. Kareivių 7A, Вильнюс',
      'find.pinCta': 'Открыть на карте →',

      'faq.kicker': 'Вопросы',
      'faq.title': 'Частые вопросы',
      'faq.sub': 'Не нашли ответа? <a href="tel:+37060222270">Позвоните</a> — с радостью ответим.',
      'faq.1q': 'Какие автомобили вы обслуживаете?', 'faq.1a': 'Обслуживаем большинство легковых автомобилей — бензиновые и дизельные. По конкретной модели или более тяжёлой технике позвоните и уточните.',
      'faq.2q': 'Нужно ли записываться заранее?', 'faq.2a': 'Рекомендуем записаться по телефону или заполнить форму — так гарантируем вам удобное время и более быстрое обслуживание. В срочном случае просто звоните.',
      'faq.3q': 'Узнаю ли я цену заранее?', 'faq.3a': 'Да. После диагностики даём чёткую смету работ и деталей, а ремонт начинаем только с вашего согласия. Никаких неожиданных счетов.',
      'faq.4q': 'Сколько длится ремонт?', 'faq.4a': 'Зависит от работ. Диагностику и мелкие работы часто выполняем в тот же день; более сложный ремонт согласуем заранее по смете.',
      'faq.5q': 'Даёте ли вы гарантию?', 'faq.5a': 'Да, на выполненные работы даём гарантию. Конкретный срок обсуждаем при приёме автомобиля, с учётом характера работ и деталей.',
      'faq.6q': 'Можно ли оставить автомобиль на весь день?', 'faq.6a': 'Да, если это нужно для работ. Договоритесь заранее по телефону — подскажем удобное время оставить и забрать автомобиль.',

      'contact.kicker': 'Запись',
      'contact.title': 'Запишите автомобиль на ремонт',
      'contact.sub': 'Заполните форму — свяжемся и согласуем удобное время. Нужно быстрее? Просто позвоните.',
      'contact.phoneK': 'Звоните',
      'contact.review': 'Мы новый сервис и собираем первые отзывы. Если останетесь довольны — оцените нас <strong>на картах Google</strong>. Это помогает другим водителям Вильнюса.',

      'form.name': 'Имя *', 'form.namePh': 'Ваше имя',
      'form.phone': 'Телефон *',
      'form.car': 'Автомобиль', 'form.carPh': 'Марка, модель, год (напр. VW Passat, 2015)',
      'form.service': 'Услуга',
      'form.opt1': 'Компьютерная диагностика', 'form.opt2': 'Ремонт двигателя', 'form.opt3': 'Ходовая и подвеска',
      'form.opt4': 'Тормозная система', 'form.opt5': 'Замена масла / фильтров', 'form.opt6': 'Подготовка к техосмотру', 'form.opt7': 'Другое / не уверен',
      'form.msg': 'Что не так?', 'form.msgPh': 'Кратко опишите неисправность или пожелание',
      'form.submit': 'Отправить запрос',
      'form.note': 'Нажав «Отправить», вы свяжетесь с нами по эл. почте <strong>lukauto78@gmail.com</strong>. Ответим как можно скорее.',
      'form.errMsg': 'Введите имя и правильный номер телефона.',
      'form.sending': 'Отправка…',
      'form.okMailto': 'Мы открыли письмо — нажмите «Отправить». Или просто позвоните +370 602 22270.',
      'form.okSent': 'Спасибо! Мы получили запрос и скоро свяжемся с вами.',
      'form.failSend': 'Не удалось отправить. Позвоните +370 602 22270.',

      'footer.tag': 'Ремонт и техобслуживание автомобилей в Вильнюсе.',
      'footer.reg': 'Запись',
      'footer.addr': 'ул. Kareivių 7A, Вильнюс',
      'footer.legal': '© <span id="year">2026</span> Lukauto, MB · Рег. код 307085604 · НДС LT100019660210',
      'footer.addr2': 'ул. Kareivių 7A-302, LT-09108 Вильнюс',

      'bar.call': 'Позвонить',
      'bar.reg': 'Записаться на ремонт'
    }
  };

  var KEY = 'lukauto-lang';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function getLang() {
    var s = stored();
    if (s === 'lt' || s === 'ru') return s;
    // fall back to browser preference, default LT
    return (navigator.language || '').slice(0, 2) === 'ru' ? 'ru' : 'lt';
  }

  function apply(lang) {
    var d = DICT[lang] || DICT.lt;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (d[k] != null) el.setAttribute('placeholder', d[k]);
    });

    if (d['meta.title']) document.title = d['meta.title'];

    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    document.querySelectorAll('.langsw__btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    window.LUKAUTO_LANG = lang;
  }

  function set(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.langsw__btn') : null;
    if (!b) return;
    set(b.getAttribute('data-lang'));
  });

  window.LUKAUTO_I18N = { apply: apply, set: set, get: getLang, dict: DICT };
  apply(getLang());
})();
