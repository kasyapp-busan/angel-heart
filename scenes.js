/* «Сердце ангела»: сцены. Кто стоит на сцене, кто спрашивает, и кто как реагирует — по очереди.
   Beat: [кто, лицо, движение, реплика (2–6 слов), частица?, подсветка?, опции?]
   Реплики — фанатская фантазия по мотивам шоу; настоящие цитаты, факты и источники — под 📎 (data.js).
   Короткие реальные фразы, использованные в пузырях (источники в REWORK.md / research/igor):
   Игорь — «Ну-ка», «Всё. Где тут загс?», «Взятие Эрмесовки», «Народное творчество», «Мы перезагружаем его»,
   «Я выиграл эту жизнь?», «Отправлено с VERTU», «Я о таком и мечтать не мог!», «Ой, Серёж, ну, честно, дурка»,
   «У меня нет ни одной китайской сумки», «Всё. Точка.», «Девочки…», Golden Retriever Boys;
   Никита — «я бы пригласил»; Холоденко — «Мої котики», «беріть валеріанку і дивіться», «Мені можна»,
   «Прогрес з українською — неймовірний», «70% — українці», вела «Половинки»;
   «Смотрите, бобёр!» — мем по просьбе Kass (момент, когда Игорь уводил внимание; точная цитата не найдена в источниках);
   комментарии фанатов — «вдова на выданье», «занимать места ещё весной», «Эрмэсовские войска!», «биркинцы», «натуралы». */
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
        ['kholodenko', 'smug', 'cameo', 'Мої котики, я з картами.', '🃏', 'mak'],
        ['net', 'love', 'cameo', 'Это шедевр!', '🔥'],
        ['lusya', 'awake', 'hop', 'Гав!', '', 'lusya'],
        ['sergei', 'smug', 'nod', '📎 — всё по правде.', '', 'facts'],
        ['sergei', 'happy', 'bounce', 'Шкалы не роняй!', '', 'meters'],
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
        ['net', 'happy', 'cameo', 'Надо было занимать места весной!', '🪑']] },
      right: { label: 'Ждать', face: 'smug', beats: [
        ['sergei', 'happy', 'bounce', '«Сердце ангела»!', '✨'],
        ['igor', 'love', 'hop', 'Ну-ка, ну-ка!', '❤️', '', { acc: [] }],
        ['kholodenko', 'happy', 'cameo', 'Беріть валеріанку і дивіться!', '🌿']] },
    },
    oleg: {
      bg: 'svg/bouquet-park.svg',
      cast: [['igor', 'neutral'], ['oleg', 'happy'], ['sergei', 'neutral']],
      ask: ['sergei', 'Олег. Рекрутер. Хочет семью.'],
      left: { label: 'Розу Олегу', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Олег, держи!', '🌹'],
        ['oleg', 'love', 'bounce', 'Я… я счастлив!', '❤️'],
        ['kholodenko', 'smug', 'cameo', 'Я «Половинки» вела. Пара!', '💞']] },
      right: { label: 'Без розы', face: 'eyeroll', beats: [
        ['igor', 'eyeroll', 'lean', 'Он встаёт в семь…'],
        ['oleg', 'sad', 'shake', 'Ну… удачи.', '💧'],
        ['net', 'smug', 'cameo', 'Вдова на выданье!', '🖤']] },
    },
    park: {
      bg: 'svg/plastic-chairs.svg',
      cast: [['igor', 'neutral', { acc: ['birkin'] }], ['maksim', 'happy'], ['sergei', 'neutral']],
      ask: ['maksim', 'Поставлю тебе свой сет!'],
      left: { label: 'Уйти', face: 'eyeroll', beats: [
        ['igor', 'eyeroll', 'lean', 'Пластик? Под Birkin?', '💸'],
        ['maksim', 'shock', 'shake', 'А мой сет?!'],
        ['sergei', 'sad', 'nod', 'Опять парк…', '🌳']] },
      right: { label: 'Розу Максиму', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Включай свой сет!', '🎶'],
        ['maksim', 'love', 'bounce', 'Ты — топ!', '❤️'],
        ['kholodenko', 'eyeroll', 'cameo', 'Котики… побачимо.']] },
    },
    scandal: {
      bg: 'svg/phone-screenshots.svg',
      cast: [['igor', 'neutral'], ['maksim', 'smug'], ['sergei', 'shock']],
      ask: ['sergei', 'Ангел… тут скриншоты.'],
      left: { label: 'Выгнать', face: 'angry', beats: [
        ['sergei', 'angry', 'shake', 'Экстренный выпуск!', '🎬'],
        ['maksim', 'shock', 'leave', 'Это не я!'],
        ['igor', 'smug', 'nod', 'Мне нужен голден ретривер.', '🐕'],
        ['net', 'shock', 'cameo', 'А пришёл тойтерьер!', '🐩']] },
      right: { label: 'Второй шанс', face: 'sad', beats: [
        ['igor', 'sad', 'lean', 'Ну… один шанс.', '💔'],
        ['maksim', 'smug', 'bounce', 'Конечно, зай.', '📱'],
        ['net', 'eyeroll', 'cameo', 'Опять натурал…', '🙄'],
        ['kholodenko', 'shock', 'cameo', 'Беріть валеріанку!', '🌿']] },
    },
    nikita: {
      bg: 'svg/perfume-portrait.svg',
      cast: [['igor', 'neutral'], ['nikita', 'happy'], ['sergei', 'neutral']],
      ask: ['nikita', 'Я нарисовал твой портрет.'],
      left: { label: 'Присмотреться', face: 'smug', beats: [
        ['igor', 'smug', 'lean', 'Красиво. Но пока нет.'],
        ['nikita', 'sad', 'shake', 'Я ехал девять часов…', '💧'],
        ['sergei', 'eyeroll', 'nod', 'Без «бы», Никита!']] },
      right: { label: 'Розу Никите', face: 'love', beats: [
        ['nikita', 'love', 'bounce', 'Я бы пригласил…', '❤️'],
        ['sergei', 'smug', 'nod', 'Без «бы»!'],
        ['igor', 'love', 'hop', 'Всё. Где тут загс?', '💍'],
        ['net', 'love', 'cameo', 'Шоколадный ретривер!', '🍫']] },
    },
    bumchik: {
      bg: 'svg/vhs-2015.svg',
      cast: [['igor', 'neutral'], ['bumchik', 'happy'], ['sergei', 'shock']],
      ask: ['sergei', 'Сказали: «какой-то тиктокер»…'],
      left: { label: 'Розу Бумчику', face: 'smug', beats: [
        ['bumchik', 'happy', 'spin', 'Снимаю! Лайк!', '📱'],
        ['igor', 'smug', 'hop', 'Контент есть контент.', '🌹'],
        ['kholodenko', 'shock', 'cameo', 'Мені можна. Вам — ні.']] },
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
        ['net', 'love', 'cameo', 'Эрмэсовские войска!', '🪖'],
        ['sergei', 'happy', 'bounce', 'Биркинцы, вперёд!', '👜']] },
      right: { label: 'Промолчать', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Народное творчество.'],
        ['net', 'happy', 'cameo', 'Бабуль, узнаёшь прабабушку?', '👵'],
        ['kholodenko', 'happy', 'cameo', 'Гідність! Записую.']] },
    },
    reboot: {
      bg: 'svg/anketa-stack.svg',
      cast: [['igor', 'smug'], ['ioann', 'neutral'], ['sergei', 'neutral']],
      ask: ['igor', 'Мы перезагружаем его!'],
      left: { label: 'Строгий отбор', face: 'smug', beats: [
        ['sergei', 'smug', 'nod', '25+ и билет сам.'],
        ['ioann', 'shock', 'shake', 'Анкет стало… три.', '📉'],
        ['kholodenko', 'happy', 'cameo', 'Нарешті зрілість!']] },
      right: { label: 'Пусть все', face: 'love', beats: [
        ['ioann', 'cry', 'shake', 'Почта взорвалась!', '📨'],
        ['igor', 'love', 'hop', 'Я выиграл эту жизнь?', '✨'],
        ['sergei', 'shock', 'hop', 'Иоанн, держись!']] },
    },

    /* ---------- side pool (3 per season) ---------- */
    casting: {
      bg: 'svg/anketa-stack.svg',
      cast: [['igor', 'neutral'], ['ioann', 'shock'], ['sergei', 'happy']],
      ask: ['ioann', 'Пришла тысяча анкет!'],
      left: { label: 'По фото', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Сначала глаза!', '😍'],
        ['net', 'eyeroll', 'cameo', 'Выбор по фото, браво.', '📸']] },
      right: { label: 'Читать письма', face: 'smug', beats: [
        ['kholodenko', 'smug', 'cameo', 'Котики, 70% — українці!', '📨'],
        ['ioann', 'shock', 'shake', 'Тут три ошибки…'],
        ['igor', 'eyeroll', 'nod', 'Диагноз по письму?', '🩺']] },
    },
    berlin: {
      bg: 'svg/stage-bull.svg',
      cast: [['igor', 'neutral'], ['sergei', 'happy', { acc: ['mic'] }]],
      ask: ['sergei', 'Берлин, sold out! Выходи!'],
      left: { label: 'На быка', face: 'shock', beats: [
        ['igor', 'shock', 'spin', 'Иии-ха!', '🐂'],
        ['sergei', 'happy', 'bounce', 'Зал ревёт!', '👏'],
        ['kholodenko', 'shock', 'cameo', 'Котики, тримайтеся!']] },
      right: { label: 'Распаковка', face: 'love', beats: [
        ['sergei', 'happy', 'bounce', 'Режем ленточку!', '🎁'],
        ['igor', 'love', 'hop', 'Две тысячи свидетелей!', '✨'],
        ['kholodenko', 'love', 'cameo', 'Прогрес з українською — неймовірний!', '👏']] },
    },
    chanel: {
      bg: 'svg/quilted-heart.svg',
      cast: [['igor', 'neutral'], ['sergei', 'smug']],
      ask: ['sergei', '«Куплю тебе Chanel». И чек.'],
      left: { label: 'Пусть едет', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Ладно, приезжай.'],
        ['sergei', 'shock', 'hop', 'Чек из аутлета!', '🧾'],
        ['kholodenko', 'eyeroll', 'cameo', 'Бюджетна чесність.']] },
      right: { label: 'Сама куплю', face: 'smug', beats: [
        ['igor', 'smug', 'hop', 'Шанелевку я сама.', '👜'],
        ['sergei', 'happy', 'bounce', 'Королева!', '👑'],
        ['net', 'love', 'cameo', 'Baronessa de Sinyak!', '🎀']] },
    },
    pravda: {
      bg: 'svg/clock-paris.svg', lusya: true,
      cast: [['igor', 'neutral'], ['sergei', 'neutral']],
      ask: ['sergei', 'В пять часов по Парижу!'],
      left: { label: 'Чай и плед', face: 'happy', beats: [
        ['igor', 'happy', 'nod', 'Сначала чай, Серёж.', '🫖'],
        ['sergei', 'happy', 'bounce', 'Сегодня праздник, мы живы!'],
        ['lusya', 'sleep', 'nod', 'Хрр…', '💤'],
        ['net', 'love', 'cameo', 'Люся — звезда выпуска!', '⭐']] },
      right: { label: 'Жёстко', face: 'smug', beats: [
        ['igor', 'smug', 'lean', 'Это точка?', '🎤'],
        ['sergei', 'shock', 'shake', 'Я тут виноват?!'],
        ['igor', 'shock', 'hop', 'Смотрите, бобёр!', '🦫', '', { look: true }],
        ['bober', 'happy', 'cameo', 'Кхм. Я бобёр.', '🪵'],
        ['igor', 'shock', 'hop', 'Ой, Серёж, ну, честно, дурка.', '🤯']] },
    },
    special: {
      bg: 'svg/natal-chart.svg',
      cast: [['igor', 'neutral'], ['astro', 'smug'], ['sergei', 'neutral']],
      ask: ['astro', 'Жених должен быть майский.'],
      left: { label: 'Верить психологу', face: 'eyeroll', beats: [
        ['kholodenko', 'smug', 'cameo', 'Я кандидат философских наук!', '🎓'],
        ['astro', 'angry', 'shake', 'А звёзды?!', '⭐'],
        ['igor', 'eyeroll', 'nod', 'Девочки, я устала.']] },
      right: { label: 'Верить звёздам', face: 'love', beats: [
        ['igor', 'love', 'hop', 'Хочу майского!', '✨'],
        ['astro', 'happy', 'spin', 'Луна в Тельце!', '🌙'],
        ['sergei', 'eyeroll', 'nod', 'Успеть бы к 17:00.', '⏰']] },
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
        ['kholodenko', 'eyeroll', 'cameo', 'Шопінг — не терапія.']] },
      right: { label: 'К анкетам', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Иоанн, к анкетам!'],
        ['ioann', 'happy', 'bounce', 'Сорок женихов!', '📨'],
        ['sergei', 'happy', 'nod', 'Вот это работа.']] },
    },
    ep9: {
      bg: 'svg/kholodenko-cards.svg',
      cast: [['igor', 'neutral'], ['kholodenko', 'smug'], ['sergei', 'neutral']],
      ask: ['kholodenko', 'Котики, що ви ховаєте?'],
      left: { label: 'Вырезать экспертов', face: 'happy', beats: [
        ['sergei', 'smug', 'nod', 'Монтаж решает.', '✂️'],
        ['kholodenko', 'shock', 'shake', 'Не хочу потом извиняться!'],
        ['igor', 'happy', 'hop', 'Свобода, девочки!']] },
      right: { label: 'Оставить', face: 'eyeroll', beats: [
        ['kholodenko', 'happy', 'bounce', 'Дуже увлекательно!'],
        ['igor', 'eyeroll', 'lean', 'Опять диагнозы…'],
        ['sergei', 'happy', 'nod', 'Рейтинги растут!', '📈']] },
    },
    vertu: {
      bg: 'svg/vertu-phone.svg',
      cast: [['igor', 'smug'], ['net', 'neutral']],
      ask: ['igor', 'Чем занимаетесь? Как дела?'],
      left: { label: 'Подписать VERTU', face: 'smug', beats: [
        ['igor', 'smug', 'hop', 'Отправлено с VERTU.', '📱'],
        ['net', 'shock', 'shake', 'Стоит как однушка!', '💸'],
        ['sergei', 'eyeroll', 'cameo', 'Скромненько.']] },
      right: { label: 'Просто спросить', face: 'happy', beats: [
        ['igor', 'happy', 'nod', 'Девочки, как вы?', '❤️'],
        ['net', 'love', 'bounce', 'Мы тебя любим!', '💌'],
        ['kholodenko', 'happy', 'cameo', 'Емпатія! Записую.']] },
    },
    soldout: {
      bg: 'svg/stage-bull.svg',
      cast: [['igor', 'neutral'], ['sergei', 'happy', { acc: ['mic'] }]],
      ask: ['sergei', 'SOLD OUT! Твой выход!'],
      left: { label: 'Выйти как Angel', face: 'smug', beats: [
        ['igor', 'smug', 'spin', 'Выходит Angel!', '✨'],
        ['net', 'love', 'cameo', 'Королева клуба!', '👑'],
        ['sergei', 'happy', 'hop', 'Зал ревёт!', '👏']] },
      right: { label: 'Сначала поплакать', face: 'cry', beats: [
        ['igor', 'cry', 'shake', 'Я о таком и мечтать не мог!', '😭'],
        ['sergei', 'happy', 'bounce', 'Тушь водостойкая?'],
        ['kholodenko', 'love', 'cameo', 'Плачте, котики. Можна!', '💧']] },
    },
    aura: {
      bg: 'svg/aura-battle.svg',
      cast: [['igor', 'neutral'], ['sergei', 'shock']],
      ask: ['sergei', 'Тебя могнули в аура батл!'],
      left: { label: 'Реванш', face: 'angry', beats: [
        ['igor', 'angry', 'shake', 'Реванш! Где Birkin?', '💅'],
        ['net', 'shock', 'cameo', 'Аура: минус сто.', '📉'],
        ['sergei', 'happy', 'nod', 'Это контент!']] },
      right: { label: 'Признать', face: 'smug', beats: [
        ['igor', 'smug', 'nod', 'Ладно. Могнул.'],
        ['kholodenko', 'happy', 'cameo', 'Прийняття! Дуже красиво.'],
        ['net', 'love', 'cameo', 'Аура: плюс тысяча.', '✨']] },
    },
    burger: {
      bg: 'svg/burger.svg',
      cast: [['igor', 'neutral'], ['kesha', 'happy']],
      ask: ['kesha', 'Бургеры в тесте!'],
      left: { label: 'Не оценить', face: 'eyeroll', beats: [
        ['igor', 'eyeroll', 'lean', 'Баронесса не оценила.', '🍔'],
        ['kesha', 'cry', 'shake', 'Я за тарелку супа!', '💧'],
        ['net', 'happy', 'cameo', 'Справедливо.', '😂']] },
      right: { label: 'Съесть', face: 'love', beats: [
        ['igor', 'shock', 'hop', 'Кеша… это шедевр?', '🍔'],
        ['kesha', 'love', 'bounce', 'Кухарка старалась!', '❤️'],
        ['sergei', 'happy', 'cameo', 'Добавку!']] },
    },
    china: {
      d: 1117, ep: 'Звонок · 17 ноября', bg: 'svg/quilted-heart.svg',
      cast: [['igor', 'neutral'], ['net', 'smug']],
      ask: ['net', 'Алло! А сумки — китайские?'],
      left: { label: 'Ответить жёстко', face: 'angry', fx: { v: 8, n: -6, l: 4 }, beats: [
        ['igor', 'angry', 'shake', 'У меня нет ни одной китайской сумки!', '👜'],
        ['net', 'shock', 'shake', 'Понял. Отбой.'],
        ['sergei', 'happy', 'cameo', 'Всё. Точка.']] },
      right: { label: 'Показать чеки', face: 'smug', fx: { n: 6, v: -6, h: 2 }, beats: [
        ['igor', 'smug', 'nod', 'Вот чеки, девочки.', '🧾'],
        ['net', 'shock', 'bounce', 'Ой. Настоящие.'],
        ['kholodenko', 'smug', 'cameo', 'Мені можна. Сумкам теж.']] },
      quote: { t: 'У меня нет ни одной китайской сумки', by: 'Игорь', src: 'по пересказу SHTOLL NEWS, 17 ноября' },
      truth: '17 ноября Парадеевич позвонил Синяку во время съёмок и спросил о слухах про сумки. По пересказу SHTOLL NEWS, Игорь ответил: «У меня нет ни одной китайской сумки». Слухи пошли после интервью Андрея Григорьева-Апполонова у Собчак: он заявил, что часть подаренных сумок якобы поддельные. «Афиша Daily» отметила, что доказательств он не представил.',
    },
    dance: {
      bg: 'svg/clock-paris.svg',
      cast: [['igor', 'neutral'], ['sergei', 'happy']],
      ask: ['sergei', 'Снимем танец?'],
      left: { label: 'Ещё дубль!', face: 'happy', beats: [
        ['igor', 'happy', 'spin', 'Ещё! Ещё!', '💃'],
        ['sergei', 'shock', 'shake', 'Я сейчас умру!', '💦'],
        ['net', 'love', 'cameo', 'Ангелы Victoria’s Secret!', '😇']] },
      right: { label: 'Один дубль', face: 'smug', beats: [
        ['igor', 'smug', 'hop', 'Один дубль, девочки.', '✨'],
        ['sergei', 'happy', 'spin', 'Красота!'],
        ['net', 'love', 'cameo', 'Ангелы Victoria’s Secret!', '😇']] },
    },
  };

  const SPINE_IDS = ['sofa', 'oleg', 'park', 'scandal', 'nikita', 'bumchik', 'ermes', 'reboot'];
  const SIDE_IDS = ['casting', 'berlin', 'chanel', 'pravda', 'special', 'mama', 'ioann', 'ep9', 'vertu', 'soldout', 'aura', 'burger', 'china', 'dance'];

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
    v0: [['igor', 'sleep'], ['net', 'sleep'], ['sergei', 'sleep'], '💤'],
    v100: [['igor', 'shock'], ['net', 'love'], ['sergei', 'shock'], '📈'],
    n0: [['igor', 'cry'], ['kholodenko', 'shock'], '🌿'],
    n100: [['igor', 'sleep'], ['kholodenko', 'happy'], '🧘'],
    l0: [['igor', 'sad'], ['ioann', 'sad'], '🥔'],
    l100: [['igor', 'love', { acc: ['birkin'] }], ['ioann', 'cry'], '🛍️'],
  };

  window.AngelStage = { SCENES, SPINE_IDS, SIDE_IDS, ENDING_CAST };
})();
