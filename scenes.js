/* «Сердце ангела»: сцены. Кто стоит на сцене, кто спрашивает, и кто как реагирует — по очереди.
   Beat: [кто, лицо, движение, реплика (2–5 слов), частица?, подсветка?]
   Реплики — фанатская фантазия; настоящие цитаты живут под 📎 (data.js). */
(() => {
  'use strict';
  const SCENES = {
    hello: {
      ep: 'Пролог', bg: 'svg/sofa-blindfold.svg', lusya: true,
      cast: [['igor', 'neutral'], ['sergei', 'happy', { acc: ['mic'] }]],
      ask: ['sergei', 'Ангел, ищем тебе жениха!'],
      left: { label: 'Ну-ка', face: 'smug', fx: {} },
      right: { label: 'Погнали!', face: 'love', fx: {} },
      beats: [
        ['igor', 'love', 'hop', 'Девочки, погнали!', '✨'],
        ['sergei', 'happy', 'bounce', 'Смахивай — и решай.', '', 'meters'],
        ['kholodenko', 'smug', 'cameo', 'А я — с картами.', '🃏', 'mak'],
        ['lusya', 'awake', 'hop', 'Гав!', '', 'lusya'],
        ['sergei', 'smug', 'nod', 'Шкалы не роняй!', '', 'meters'],
      ],
    },

    /* ---------- spine ---------- */
    sofa: {
      bg: 'svg/sofa-blindfold.svg',
      cast: [['igor', 'neutral', { acc: ['mask'] }], ['sergei', 'smug', { acc: ['mic'] }]],
      ask: ['sergei', 'Не поворачивайся!'],
      left: { label: 'Подсмотреть', face: 'shock', beats: [
        ['igor', 'shock', 'hop', 'Ой, мужчины!', '❤️', '', { acc: [] }],
        ['sergei', 'angry', 'shake', 'Ангел! Рано!', '💢'],
        ['kholodenko', 'smug', 'cameo', 'Импульсивно. Записываю.']] },
      right: { label: 'Ждать', face: 'smug', beats: [
        ['sergei', 'happy', 'bounce', '«Сердце ангела»!', '✨'],
        ['igor', 'love', 'hop', 'Ну-ка, ну-ка!', '❤️', '', { acc: [] }],
        ['kholodenko', 'happy', 'cameo', 'Умеет ждать. Плюс.']] },
    },
    oleg: {
      bg: 'svg/bouquet-park.svg',
      cast: [['igor', 'neutral'], ['oleg', 'happy'], ['sergei', 'neutral']],
      ask: ['sergei', 'Олег. Рекрутер. Хочет семью.'],
      left: { label: 'Розу Олегу', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Олег, держи!', '🌹'],
        ['oleg', 'love', 'bounce', 'Я… я счастлив!', '❤️'],
        ['kholodenko', 'smug', 'cameo', 'Стабильность. Записываю.']] },
      right: { label: 'Без розы', face: 'eyeroll', beats: [
        ['igor', 'eyeroll', 'lean', 'Он встаёт в семь…'],
        ['oleg', 'sad', 'shake', 'Ну… удачи.', '💧'],
        ['sergei', 'smug', 'nod', 'Следующий!']] },
    },
    park: {
      bg: 'svg/plastic-chairs.svg',
      cast: [['igor', 'neutral', { acc: ['birkin'] }], ['maksim', 'happy'], ['sergei', 'neutral']],
      ask: ['maksim', 'Поставлю тебе свой сет!'],
      left: { label: 'Уйти', face: 'eyeroll', beats: [
        ['igor', 'eyeroll', 'lean', 'Пластик? Под Birkin?', '💸'],
        ['maksim', 'shock', 'shake', 'А мой сет?!'],
        ['sergei', 'sad', 'nod', 'Опять парк…']] },
      right: { label: 'Розу Максиму', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Включай свой сет!', '🎶'],
        ['maksim', 'love', 'bounce', 'Ты — топ!', '❤️'],
        ['kholodenko', 'eyeroll', 'cameo', 'Посмотрим, котики.']] },
    },
    scandal: {
      bg: 'svg/phone-screenshots.svg',
      cast: [['igor', 'neutral'], ['maksim', 'smug'], ['sergei', 'shock']],
      ask: ['sergei', 'Ангел… тут скриншоты.'],
      left: { label: 'Выгнать', face: 'angry', beats: [
        ['sergei', 'angry', 'shake', 'Экстренный выпуск!', '🎬'],
        ['maksim', 'shock', 'leave', 'Это не я!'],
        ['igor', 'smug', 'nod', 'Тойтерьер, на выход.']] },
      right: { label: 'Второй шанс', face: 'sad', beats: [
        ['igor', 'sad', 'lean', 'Ну… один шанс.', '💔'],
        ['maksim', 'smug', 'bounce', 'Конечно, зай.'],
        ['kholodenko', 'shock', 'cameo', 'Котики, я в шоке.']] },
    },
    nikita: {
      bg: 'svg/perfume-portrait.svg',
      cast: [['igor', 'neutral'], ['nikita', 'happy'], ['sergei', 'neutral']],
      ask: ['nikita', 'Я нарисовал твой портрет.'],
      left: { label: 'Присмотреться', face: 'smug', beats: [
        ['igor', 'smug', 'lean', 'Красиво. Но пока нет.'],
        ['nikita', 'sad', 'shake', 'Я ехал два дня…', '💧'],
        ['sergei', 'eyeroll', 'nod', 'Без «бы», Никита!']] },
      right: { label: 'Розу Никите', face: 'love', beats: [
        ['nikita', 'love', 'bounce', 'Я бы пригласил…', '❤️'],
        ['sergei', 'smug', 'nod', 'Без «бы»!'],
        ['igor', 'love', 'hop', 'Всё. Где тут загс?', '💍']] },
    },
    bumchik: {
      bg: 'svg/vhs-2015.svg',
      cast: [['igor', 'neutral'], ['bumchik', 'happy'], ['sergei', 'shock']],
      ask: ['sergei', 'Сказали: «какой-то тиктокер»…'],
      left: { label: 'Розу Бумчику', face: 'smug', beats: [
        ['bumchik', 'happy', 'spin', 'Снимаю! Лайк!', '📱'],
        ['igor', 'smug', 'hop', 'Контент есть контент.', '🌹'],
        ['kholodenko', 'shock', 'cameo', 'Без комментариев.']] },
      right: { label: 'В гримёрку', face: 'angry', beats: [
        ['igor', 'angry', 'leave', 'Я в гримёрку.'],
        ['bumchik', 'shock', 'shake', 'Э! Стрим идёт!'],
        ['ioann', 'happy', 'cameo', 'Букет — от меня.', '💐']] },
    },
    ermes: {
      bg: 'svg/pilotka-medal.svg',
      cast: [['igor', 'smug', { acc: ['pilotka'] }], ['sergei', 'happy']],
      ask: ['sergei', 'Ты в пилотке. Везде.'],
      left: { label: 'Возглавить', face: 'smug', beats: [
        ['igor', 'smug', 'hop', 'Взятие Эрмесовки!', '🎖️'],
        ['sergei', 'happy', 'bounce', 'Республика Биркин!', '👜'],
        ['kholodenko', 'eyeroll', 'cameo', 'Мания величия. Мило.']] },
      right: { label: 'Промолчать', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Народное творчество.'],
        ['sergei', 'sad', 'shake', 'А контент?', '📉'],
        ['kholodenko', 'happy', 'cameo', 'Достоинство. Записываю.']] },
    },
    reboot: {
      bg: 'svg/anketa-stack.svg',
      cast: [['igor', 'smug'], ['ioann', 'neutral'], ['sergei', 'neutral']],
      ask: ['igor', 'Мы перезагружаем его!'],
      left: { label: 'Строгий отбор', face: 'smug', beats: [
        ['sergei', 'smug', 'nod', '25+ и билет сам.'],
        ['ioann', 'shock', 'shake', 'Анкет стало… три.', '📉'],
        ['kholodenko', 'happy', 'cameo', 'Вот это зрелость.']] },
      right: { label: 'Пусть все', face: 'love', beats: [
        ['ioann', 'cry', 'shake', 'Почта взорвалась!', '📨'],
        ['igor', 'love', 'hop', 'Больше женихов!', '❤️'],
        ['sergei', 'shock', 'hop', 'Иоанн, держись!']] },
    },

    /* ---------- side pool (2 per season) ---------- */
    casting: {
      bg: 'svg/anketa-stack.svg',
      cast: [['igor', 'neutral'], ['ioann', 'shock'], ['sergei', 'happy']],
      ask: ['ioann', 'Пришла тысяча анкет!'],
      left: { label: 'По фото', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Сначала глаза!', '😍'],
        ['kholodenko', 'eyeroll', 'cameo', 'По фото видно только свет.']] },
      right: { label: 'Читать письма', face: 'smug', beats: [
        ['kholodenko', 'smug', 'cameo', 'Письмо — окно в душу.'],
        ['ioann', 'shock', 'shake', 'Тут три ошибки…'],
        ['igor', 'eyeroll', 'nod', 'И чужой «Гелик».', '🚙']] },
    },
    berlin: {
      bg: 'svg/stage-bull.svg',
      cast: [['igor', 'neutral'], ['sergei', 'happy', { acc: ['mic'] }]],
      ask: ['sergei', 'Берлин, sold out! Выходи!'],
      left: { label: 'На быка', face: 'shock', beats: [
        ['igor', 'shock', 'spin', 'Иии-ха!', '🐂'],
        ['sergei', 'happy', 'bounce', 'Зал ревёт!', '👏'],
        ['kholodenko', 'shock', 'cameo', 'Нервы, котики!']] },
      right: { label: 'Распаковка', face: 'love', beats: [
        ['sergei', 'happy', 'bounce', 'Режем ленточку!', '🎁'],
        ['igor', 'love', 'hop', 'Две тысячи свидетелей!', '✨'],
        ['kholodenko', 'smug', 'cameo', 'Шопинг-терапия.']] },
    },
    chanel: {
      bg: 'svg/quilted-heart.svg',
      cast: [['igor', 'neutral'], ['sergei', 'smug']],
      ask: ['sergei', '«Куплю тебе Chanel». И чек.'],
      left: { label: 'Пусть едет', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Ладно, приезжай.'],
        ['sergei', 'shock', 'hop', 'Чек из аутлета!', '🧾'],
        ['kholodenko', 'eyeroll', 'cameo', 'Бюджетная честность.']] },
      right: { label: 'Сама куплю', face: 'smug', beats: [
        ['igor', 'smug', 'hop', 'Шанелевку я сама.', '👜'],
        ['sergei', 'happy', 'bounce', 'Королева!', '👑'],
        ['kholodenko', 'happy', 'cameo', 'Самодостаточность. Плюс.']] },
    },
    pravda: {
      bg: 'svg/clock-paris.svg', lusya: true,
      cast: [['igor', 'neutral'], ['sergei', 'neutral']],
      ask: ['sergei', 'Сегодня ты — интервьюер.'],
      left: { label: 'Чай и плед', face: 'happy', beats: [
        ['igor', 'happy', 'nod', 'Сначала чай, Серёж.', '🫖'],
        ['sergei', 'happy', 'bounce', 'Уютненько.'],
        ['lusya', 'sleep', 'nod', 'Хрр…', '💤']] },
      right: { label: 'Жёстко', face: 'smug', beats: [
        ['igor', 'smug', 'lean', 'Ну что, правду?', '🎤'],
        ['sergei', 'shock', 'shake', 'Я тут виноват?!'],
        ['igor', 'shock', 'hop', 'Пипец вообще, Серёжа.', '🤯']] },
    },
    special: {
      bg: 'svg/natal-chart.svg',
      cast: [['igor', 'neutral'], ['astro', 'smug'], ['sergei', 'neutral']],
      ask: ['astro', 'Жених должен быть майский.'],
      left: { label: 'Верить психологу', face: 'eyeroll', beats: [
        ['kholodenko', 'smug', 'cameo', 'Идеальных не бывает.'],
        ['astro', 'angry', 'shake', 'А звёзды?!', '⭐'],
        ['igor', 'eyeroll', 'nod', 'Девочки, я устала.']] },
      right: { label: 'Верить звёздам', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Хочу майского!', '✨'],
        ['astro', 'happy', 'spin', 'Луна в Тельце!', '🌙'],
        ['sergei', 'eyeroll', 'nod', 'Успеть бы к 17:00.']] },
    },
    mama: {
      bg: 'svg/pirozhki.svg',
      cast: [['igor', 'neutral'], ['mama', 'happy'], ['kesha', 'happy']],
      ask: ['kesha', 'Пирожки от мамы Любы!'],
      left: { label: 'Пирожки', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Мам, ещё один!', '🥟'],
        ['mama', 'happy', 'bounce', 'Кушай, кушай!', '❤️'],
        ['kesha', 'happy', 'nod', 'Кухарка баронессы!']] },
      right: { label: 'Ресторан', face: 'smug', beats: [
        ['igor', 'smug', 'lean', 'Мам, у меня съёмка.'],
        ['mama', 'sad', 'shake', 'А пирожки?..', '💧'],
        ['kesha', 'happy', 'hop', 'Мне больше!', '🥟']] },
    },
    ioann: {
      bg: 'svg/quilted-heart.svg',
      cast: [['igor', 'neutral', { acc: ['birkin'] }], ['ioann', 'neutral'], ['sergei', 'neutral']],
      ask: ['ioann', 'Пакеты Chanel. И сорок анкет.'],
      left: { label: 'Ещё бутик', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Ещё один, Иоанн!', '🛍️'],
        ['ioann', 'cry', 'shake', 'Рук всего две!', '💦'],
        ['kholodenko', 'eyeroll', 'cameo', 'Шопинг — не терапия.']] },
      right: { label: 'К анкетам', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Иоанн, к анкетам!'],
        ['ioann', 'happy', 'bounce', 'Сорок женихов!', '📨'],
        ['sergei', 'happy', 'nod', 'Вот это работа.']] },
    },
    ep9: {
      bg: 'svg/kholodenko-cards.svg',
      cast: [['igor', 'neutral'], ['kholodenko', 'smug'], ['sergei', 'neutral']],
      ask: ['kholodenko', 'Что вы прячете от камеры?'],
      left: { label: 'Вырезать экспертов', face: 'happy', beats: [
        ['sergei', 'smug', 'nod', 'Монтаж решает.', '✂️'],
        ['kholodenko', 'shock', 'shake', 'Меня? Вырезать?!'],
        ['igor', 'happy', 'hop', 'Свобода, девочки!']] },
      right: { label: 'Оставить', face: 'eyeroll', beats: [
        ['kholodenko', 'happy', 'bounce', 'Дуже увлекательно!'],
        ['igor', 'eyeroll', 'lean', 'Опять диагнозы…'],
        ['sergei', 'happy', 'nod', 'Рейтинги растут!', '📈']] },
    },
  };

  const SPINE_IDS = ['sofa', 'oleg', 'park', 'scandal', 'nikita', 'bumchik', 'ermes', 'reboot'];
  const SIDE_IDS = ['casting', 'berlin', 'chanel', 'pravda', 'special', 'mama', 'ioann', 'ep9'];

  /* who stands on stage at each ending */
  const ENDING_CAST = {
    oleg: [['igor', 'love'], ['oleg', 'love'], ['sergei', 'happy'], '❤️'],
    maksim: [['igor', 'love'], ['maksim', 'love'], ['sergei', 'happy'], '🎶'],
    toy: [['igor', 'cry'], ['maksim', 'smug'], ['sergei', 'angry'], '💔'],
    nikita: [['igor', 'love'], ['nikita', 'love'], ['sergei', 'happy'], '💍'],
    bumchik: [['igor', 'happy'], ['bumchik', 'love'], ['sergei', 'shock'], '📱'],
    noshow: [['igor', 'sad'], ['sergei', 'sad'], '💧'],
    sergei: [['igor', 'love'], ['sergei', 'love', { acc: ['rose'] }], '🤍'],
    self: [['igor', 'love', { acc: ['birkin', 'rose'] }], ['sergei', 'happy'], '👜'],
    reboot: [['igor', 'smug'], ['ioann', 'shock'], ['sergei', 'happy'], '🔁'],
    h0: [['igor', 'sad'], ['kholodenko', 'sad'], '🧊'],
    h100: [['igor', 'love'], ['sergei', 'shock'], '❤️'],
    v0: [['igor', 'sleep'], ['sergei', 'sleep'], '💤'],
    v100: [['igor', 'shock'], ['bumchik', 'happy'], ['sergei', 'shock'], '📈'],
    n0: [['igor', 'cry'], ['kholodenko', 'shock'], '💦'],
    n100: [['igor', 'sleep'], ['kholodenko', 'happy'], '🧘'],
    l0: [['igor', 'sad'], ['ioann', 'sad'], '🥔'],
    l100: [['igor', 'love', { acc: ['birkin'] }], ['ioann', 'cry'], '🛍️'],
  };

  window.AngelStage = { SCENES, SPINE_IDS, SIDE_IDS, ENDING_CAST };
})();
