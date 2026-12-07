/* ==========================================================================
   QA WRAPPED 2026 [26.12 EDITION v5.2]
   48 slides • 26.12 & type26.12 visual language • 20 cue-matched tracks
   Deep Yandex Tracker 2026 mining • Zero AI-slop roles
   ========================================================================== */

const TRACKS = {
  parallel:    { file: 'audio/01_parallel.mp3',       label: 'OVERWERK, Pilotpriest — Parallel',        mood: 'electro', bpm: 124 },
  young:       { file: 'audio/14_outro.mp3',          label: 'Vacations — Young',                       mood: 'indie',   bpm: 108 },
  stagedrop:   { file: 'audio/02_lose_my_mind.mp3',   label: 'Don Toliver, Doja Cat — Lose My Mind',    mood: 'f1',      bpm: 122 },
  stagefull:   { file: 'audio/07_dead_again.mp3',     label: 'Jadu Heart — Dead, Again',                mood: 'indie',   bpm: 112 },
  f1:          { file: 'audio/02_lose_my_mind.mp3',   label: 'Don Toliver, Doja Cat — Lose My Mind',    mood: 'f1',      bpm: 122 },
  shadows:     { file: 'audio/02_lose_my_mind.mp3',   label: 'Don Toliver, Doja Cat — Lose My Mind',    mood: 'f1',      bpm: 122 },
  crown:       { file: 'audio/03_boss_stage.mp3',     label: 'Lastfragment — Stage',                    mood: 'phonk',   bpm: 128 },
  daylight:    { file: 'audio/04_daylight.mp3',       label: 'Max Richter — On The Nature Of Daylight', mood: 'strings', bpm: 64  },
  night:       { file: 'audio/05_night.mp3',          label: 'IVOXYGEN — the girl next door',           mood: 'cloud',   bpm: 96  },
  deadagain:   { file: 'audio/05_night.mp3',          label: 'IVOXYGEN — the girl next door',           mood: 'cloud',   bpm: 96  },
  giveitall:   { file: 'audio/03_heavy_crown.mp3',   label: 'Linkin Park — Heavy Is The Crown',      mood: 'rock',    bpm: 128, startSec: 0.6 },
  nov12:       { file: 'audio/03_heavy_crown.mp3',   label: 'Linkin Park — Heavy Is The Crown',      mood: 'rock',    bpm: 128, startSec: 0.6 },
  batidao:     { file: 'audio/07_dead_again.mp3',     label: 'Jadu Heart — Dead, Again',                mood: 'indie',   bpm: 112 },
  amok:        { file: 'audio/07_dead_again.mp3',     label: 'Jadu Heart — Dead, Again',                mood: 'indie',   bpm: 112 },
  domino:      { file: 'audio/08_maks.mp3',           label: 'Dimension — Domino',                      mood: 'dnb',     bpm: 172 },
  rush:        { file: 'audio/09_oleg.mp3',           label: 'Dutch Melrose, Benny Mayne — RUSH',       mood: 'rush',    bpm: 128 },
  bunker:      { file: 'audio/10_bunker_boots.mp3',   label: 'ftshsm — Бункер бутс ★ Трек года',       mood: 'phonk',   bpm: 134 },
  actor:       { file: 'audio/11_dimap.mp3',          label: 'HUSSVRX, $werve — HALLUCINATION',         mood: 'slowed',  bpm: 92  },
  propionate:  { file: 'audio/12_denis.mp3',          label: 'HELLBLADE — PROPIONATE',                  mood: 'phonk',   bpm: 132 },
  invisible:   { file: 'audio/13_roma.mp3',           label: 'Duran Duran — INVISIBLE',                 mood: 'synth',   bpm: 118 },
  letithappen: { file: 'audio/15_let_it_happen.mp3',  label: 'Tame Impala — Let It Happen ★',          mood: 'synth',   bpm: 125 }
};

const HERO_CARDS = {
  maks: {
    id: 'maks', arcIdx: 28, slideIdx: 30,
    world: 'w-chaos', fx: 'none', light: false, numClass: 'type-vapor',
    bgHex: '#060708', color: '#b7ff00',
    heroNum: '476', heroNumLabel: 'ЗАДАЧ ЗАКРЫТО • ПИК В 06:00 МСК',
    name: 'Максим Казанцев', role: 'Релизы, автохилл и тикеты в 6 утра',
    badge: '01 / 06 • #1 ПО ЗАДАЧАМ',
    metrics: [['476', 'задач закрыто'], ['615', 'создано + 21 крит'], ['06:00', 'пик в Трекере']],
    quote: '«Я буквально не могу курсором двигать)) мешаю агенту»',
    footer: '#1 ЗАДАЧИ • #1 КРИТЫ • 06:00 МСК',
    dossier: {
      partner: 'Олег Бабич (868 быстрых диалогов)',
      words: '«release / beta» (95%), «агент / MCP» (#1 — 28)',
      kvs: [['476', 'закрыто (#1)'], ['615', 'создано (#1)'], ['7', 'очередей Яндекса'], ['63.6 мин', 'спидран закрытия'], ['34 дня', 'макс. выдержка'], ['95%+', 'багов уходят в фикс']],
      note: 'Пик создания тикетов — 06:00 МСК (16 тикетов, пока Москва спит!). Поднял full_mock CI и Autoheal, поймал OOM в Allure и 21 крит/блокер.'
    }
  },
  oleg: {
    id: 'oleg', arcIdx: 31, slideIdx: 33,
    world: 'w-cobalt-blur', fx: 'none', light: true, numClass: 'type-cobalt',
    bgHex: '#ecebe5', color: '#1d3bff',
    heroNum: '18с', heroNumLabel: 'МЕДИАНА ОТВЕТА • СПИДРАН 19.9 МИН',
    name: 'Олег Бабич', role: '18 секунд на ответ и конфиги до багрепорта',
    badge: '02 / 06 • #1 СКОРОСТЬ',
    metrics: [['18 сек', 'медиана ответа'], ['19.9м', 'спидран Трекера'], ['81 дн', '«Написать ТК»']],
    quote: '«Конфиги я еще до багрепорта нашел все и проверил (тестинг/прод)»',
    footer: '#1 СКОРОСТЬ • #1 СПИДРАН • #1 ЮМОР',
    dossier: {
      partner: 'Максим Казанцев (868 диалогов) & Дима Б. (542)',
      words: '«пупупу» (90%!), «ваще» (100%!), «500/упал» (#1 — 31)',
      kvs: [['19.9 мин', 'спидран года (#1!)'], ['81 день', '«Написать ТК»'], ['146', 'задач закрыто (#2)'], ['114', '«хаха/ору» (#1)'], ['36×', 'вечерний страж (#1)'], ['11', 'смоуков прода (#1)']],
      note: 'Быстрее всех в команде отвечает в чате (18 сек) и быстрее всех закрыл задачу в Трекере (19.9 мин). При этом «Написать ТК на смены в кладанах» зрела 81 день — вечная классика QA.'
    }
  },
  dimab: {
    id: 'dimab', arcIdx: 34, slideIdx: 36,
    world: 'w-halftone', fx: 'halftone', light: false, numClass: 'type-prism',
    bgHex: '#070506', color: '#ffce4a',
    heroNum: '11', heroNumLabel: 'ОЧЕРЕДЕЙ ЯНДЕКСА • 7 НЕДЕЛЬ ДЕЖУРСТВ',
    name: 'Дмитрий Борона', role: '7 недель дежурств, 11 очередей и вайбкодинг',
    badge: '03 / 06 • #1 ДЕЖУРСТВА',
    metrics: [['7 нед.', 'дежурств (#1)'], ['11', 'очередей (#1)'], ['158 дн', 'рекорд выдержки']],
    quote: '«Смотрю, круто инструкция есть. А это оказывается моя»',
    footer: '#1 ДЕЖУРСТВА • #1 ОХВАТ ОЧЕРЕДЕЙ • 67× БУНКЕР БУТС',
    dossier: {
      partner: 'Олег Бабич (542 диалога) & Максим (421)',
      words: '«пжста» (100%!), «благодарю» (83%), «лавка/склад» (#1 — 46)',
      kvs: [['11', 'очередей Яндекса (#1)'], ['7 нед.', 'дежурств (#1)'], ['158 дн.', 'выдержка года (#1)'], ['58.1 мин', 'спидран закрытия'], ['145 дн.', 'в чате (#1)'], ['54', '«спасибо» команде (#1)']],
      note: 'Проник в 11 разных очередей Яндекса, выдержал тикет про локализацию «Денег» 158 дней, завёл 2 легендарных тикета «probe» и навайбкодил скрипт для товаров Лавки.'
    }
  },
  dimap: {
    id: 'dimap', arcIdx: 37, slideIdx: 39,
    world: 'w-crimson-poster', fx: 'none', light: false, numClass: 'type-prism',
    bgHex: '#9e0a10', color: '#ffe033',
    heroNum: '60', heroNumLabel: 'ДЬЮТОВ ПОЙМАНО • 266 ОТВЕТОВ НА «?»',
    name: 'Дмитрий Прокудин', role: '60 дьютов, 266 ответов и 0 лишних слов',
    badge: '04 / 06 • #1 БАГХАНТЕР',
    metrics: [['60', 'дьютов поймано'], ['266', 'ответов (#1)'], ['37×', '«спасибо» (#1)']],
    quote: '«на тикет посмотрел вроде ок — протестировано»',
    footer: '#1 БАГХАНТЕР • #1 ОТВЕТЫ • 12:00 ПИК',
    dossier: {
      partner: 'Максим Казанцев (582 диалога) & Олег (421)',
      words: '«походу» (52%), «прикол» (50%), «спасиб» (61%)',
      kvs: [['60', 'дьютов поймал (#1)'], ['266', 'быстрых ответов (#1)'], ['37', '«спасибо» (#1)'], ['12:00', '27 тикетов в полдень'], ['91 день', 'интеграция с пакетами'], ['26.7', 'симв/смс (лаконизм)']],
      note: 'Поймал баг, где фото термосумки улетало в ФК Селфи, нашёл «пасхалку на карте аренды», написал доку по MCP и выручал команду чаще всех (37 «спасибо»).'
    }
  },
  denis: {
    id: 'denis', arcIdx: 40, slideIdx: 42,
    world: 'w-moire', fx: 'moire', light: false, numClass: 'type-prism',
    bgHex: '#050608', color: '#2cf5ff',
    heroNum: '316', heroNumLabel: 'ТРЕДОВ WMS И ЗАКАЗЫ • 6 ОЧЕРЕДЕЙ',
    name: 'Денис Соловьёв', role: 'WMS, заказы и «погружение в ии»',
    badge: '05 / 06 • #1 WMS & ЗАКАЗЫ',
    metrics: [['316', 'WMS & заказы'], ['56 / 6', 'дьютов и недель'], ['6×', '«Не воспр.» (#1)']],
    quote: '«я себе всех курьеров заказами заблочил)»',
    footer: '#1 WMS & ЗАКАЗЫ • #2 БАГХАНТЕР • 17:00 ПИК',
    dossier: {
      partner: 'Максим Казанцев (564 диалога) & Олег (433)',
      words: '«заказ» (#1 — 104!), «слот/смена» (#1 — 37!), «отображается» (77%)',
      kvs: [['316', 'тредов WMS+заказы (#1)'], ['461', 'на радаре (#2)'], ['6', 'очередей Яндекса (#3)'], ['71 день', 'отказ от старой вёрстки'], ['6×', '«Не воспроизводится»'], ['144 дн.', 'в чате (#2)']],
      note: 'Автор легендарного тикета «погружение в ии», поймал исчезновение модалки «Вы точно отдали заказ?» и крит автопринятия, а под закрытие дня (17–18 МСК) приносит свежие баги.'
    }
  },
  roma: {
    id: 'roma', arcIdx: 43, slideIdx: 45,
    world: 'w-vortex', fx: 'vortex', light: false, numClass: 'type-vapor',
    bgHex: '#040507', color: '#b7ff00',
    heroNum: '×3', heroNumLabel: 'КПД 18/100 • СПИДРАН 23.2 МИН',
    name: 'Роман Василык', role: 'КПД ×3 и самые точные реплики в чате',
    badge: '06 / 06 • #1 КПД ГОДА',
    metrics: [['18/100', 'КПД задач (#1)'], ['23.2м', 'спидран (#2)'], ['105', 'QA-задач за год']],
    quote: '«Симулятор скачивания сборок (в моем случае еще и прода)»',
    footer: '#1 КПД ×3 • #2 СПИДРАН • INVISIBLE',
    dossier: {
      partner: 'Точечные ответы (68 раз по делу)',
      words: '«прост», «токен», лучшая плотность текста (8.9 слов/смс)',
      kvs: [['18 / 100', 'задач на 100 смс (#1)'], ['23.2 мин', 'спидран ретеста (#2)'], ['105', 'QA-задач за год'], ['21', 'дьют поймано'], ['47 дней', 'макс. выдержка'], ['18:00', 'пик создания тикетов']],
      note: 'Заметил просвет карты под шторкой после тапа по иконке Wi-Fi, остановил блокер логина, разнёс ретест модульного баланса за 23 минуты и выдал лучшую шутку 12 ноября про пиво и будильник.'
    }
  }
};

const BUZZ_TOPS = {
  'заказ': [['Денис', 104], ['Дима Б.', 94], ['Олег', 69], ['Дима П.', 57], ['Максим', 51], ['Роман', 43]],
  'прод': [['Максим', 65], ['Олег', 49], ['Дима Б.', 27], ['Денис', 22], ['Дима П.', 21], ['Роман', 12]],
  'курьер / кура': [['Максим', 44], ['Олег', 33], ['Дима Б.', 31], ['Денис', 27], ['Дима П.', 27], ['Роман', 18]],
  'лавка / склад': [['Дима Б.', 46], ['Олег', 39], ['Денис', 28], ['Максим', 21], ['Дима П.', 20], ['Роман', 9]],
  'дьют': [['Максим', 38], ['Дима Б.', 35], ['Олег', 28], ['Денис', 26], ['Дима П.', 7], ['Роман', 5]],
  'слот / смена': [['Денис', 37], ['Олег', 28], ['Дима П.', 22], ['Дима Б.', 22], ['Максим', 18], ['Роман', 9]],
  '500 / упал': [['Олег', 31], ['Дима Б.', 24], ['Максим', 22], ['Денис', 21], ['Дима П.', 16], ['Роман', 11]],
  'тестинг': [['Олег', 26], ['Максим', 24], ['Дима Б.', 24], ['Дима П.', 16], ['Роман', 9], ['Денис', 7]],
  'ИИ / MCP / агент': [['Максим', 28], ['Олег', 21], ['Дима Б.', 20], ['Дима П.', 20], ['Роман', 6], ['Денис', 1]],
  'аллюр / автотест': [['Максим', 21], ['Дима Б.', 19], ['Олег', 18], ['Денис', 8], ['Дима П.', 2], ['Роман', 2]]
};

const SHEETS = {
  chat_tops: {
    kicker: 'ТОП-6 ЧАТА • 10 711 СООБЩЕНИЙ',
    title: 'Кто держал пульс Телемоста',
    tabs: [
      { id: 'msgs', label: 'Сообщения', rows: [['Максим Казанцев', 2535, '23.7%'], ['Олег Бабич', 2236, '20.9%'], ['Дмитрий Борона', 1872, '17.5%'], ['Дмитрий Прокудин', 1764, '16.5%'], ['Денис Соловьёв', 1678, '15.7%'], ['Роман Василык', 582, '5.4%']] },
      { id: 'words', label: 'Слова', rows: [['Максим Казанцев', 17570, '58.2 симв/смс'], ['Олег Бабич', 13338, '33.5 симв/смс'], ['Дмитрий Борона', 12399, '47.1 симв/смс'], ['Дмитрий Прокудин', 7902, '26.7 симв/смс'], ['Денис Соловьёв', 7894, '35.6 симв/смс'], ['Роман Василык', 5211, '56.9 симв/смс']] },
      { id: 'laugh', label: 'Смех', rows: [['Олег Бабич', 120, 'король юмора'], ['Дмитрий Борона', 26, ''], ['Денис Соловьёв', 21, ''], ['Максим Казанцев', 15, ''], ['Роман Василык', 15, ''], ['Дмитрий Прокудин', 13, '']] },
      { id: 'links', label: 'Ссылки', rows: [['Максим Казанцев', 173, '1 024 реплая'], ['Дмитрий Борона', 151, '458 реплаев'], ['Денис Соловьёв', 127, '245 реплаев'], ['Дмитрий Прокудин', 51, '240 реплаев'], ['Олег Бабич', 27, '634 реплая'], ['Роман Василык', 18, '109 реплаев']] }
    ],
    note: 'Рекорд стабильности в чате: Дима Борона писал 145 дней из ~150 рабочих, Максим и Денис — по 144 дня.'
  },
  receipt_tops: {
    kicker: 'РАСШИФРОВКА ЧЕКА №2026',
    title: 'Смоуки прода и дни в строю',
    tabs: [
      { id: 'smokes', label: 'Смоуки и регрессы (48)', rows: [['Максим Казанцев', 11, ''], ['Олег Бабич', 11, ''], ['Дмитрий Прокудин', 10, ''], ['Денис Соловьёв', 8, ''], ['Дмитрий Борона', 5, ''], ['Роман Василык', 3, '']] },
      { id: 'days', label: 'Активные дни в чате', rows: [['Дмитрий Борона', 145, '#1'], ['Максим Казанцев', 144, '#2'], ['Денис Соловьёв', 144, '#2'], ['Олег Бабич', 137, ''], ['Дмитрий Прокудин', 137, ''], ['Роман Василык', 102, '']] }
    ],
    note: 'Все цифры сверены по Трекеру за 2026 год и полной выгрузке Телемоста с 26 марта по 4 декабря.'
  },
  tracker_qa: {
    kicker: 'ТРЕКЕР • ОЧЕРЕДЬ QA (725 ЗАДАЧ)',
    title: 'Детализация по QA-задачам',
    tabs: [
      { id: 'qa725', label: 'QA-задачи (725)', rows: [['Максим Казанцев', 166, '22.9%'], ['Олег Бабич', 138, '19.0%'], ['Денис Соловьёв', 132, '18.2%'], ['Роман Василык', 105, '14.5%'], ['Дмитрий Прокудин', 102, '14.1%'], ['Дмитрий Борона', 82, '11.3%']] },
      { id: 'all989', label: 'Все закрытые (989)', rows: [['Максим Казанцев', 476, 'вкл. автохилл'], ['Олег Бабич', 146, ''], ['Денис Соловьёв', 116, ''], ['Дмитрий Прокудин', 109, ''], ['Дмитрий Борона', 86, ''], ['Роман Василык', 56, '']] }
    ],
    note: 'Почти по 2 проверенные задачи каждый календарный день года — на команду из 6 человек.'
  },
  duty_closed: {
    kicker: 'ДЕЖУРСТВА • ФИНАЛЬНЫЕ ЗАКРЫТИЯ',
    title: 'Кто лично закрыл 139 дьютов',
    tabs: [
      { id: 'closed139', label: 'Закрыто лично (139)', rows: [['Максим Казанцев', 71, '51%'], ['Дмитрий Борона', 40, '29%'], ['Олег Бабич', 10, ''], ['Дмитрий Прокудин', 10, ''], ['Денис Соловьёв', 5, ''], ['Роман Василык', 3, '']] },
      { id: 'weeks29', label: 'Недели дежурств (29)', rows: [['Дмитрий Борона', 7, '#1'], ['Олег Бабич', 6, '#2'], ['Денис Соловьёв', 6, '#2'], ['Максим Казанцев', 5, '#3'], ['Дмитрий Прокудин', 5, '#3']] }
    ],
    note: 'Всего за 2026 год по стриму «Курьеры и order-flow» прилетело 604 дьюта — 529 уже закрыто (87.6%).'
  },
  tracker_queues: {
    kicker: 'ТРЕКЕР • ОХВАТ И РЕЗОЛЮЦИИ',
    title: 'Очереди Яндекса и «Не воспроизводится»',
    tabs: [
      { id: 'queues', label: 'Разных очередей', rows: [['Дмитрий Борона', 11, 'Такси, Еда, Байки, Поддержка, Безоп.'], ['Максим Казанцев', 7, 'Автотесты, Байки, Такси, Про'], ['Денис Соловьёв', 6, 'Такси, QC, Про'], ['Дмитрий Прокудин', 5, 'Такси, Поддержка, Про'], ['Олег Бабич', 4, 'Такси, Про'], ['Роман Василык', 2, 'Лазерный фокус']] },
      { id: 'wontfix', label: '«Не воспр.» + Won’t Fix', rows: [['Дмитрий Прокудин', 12, '4 не воспр. + 8 won’t fix'], ['Дмитрий Борона', 9, '5 не воспр. + 4 won’t fix'], ['Денис Соловьёв', 9, '6 не воспр. (#1!) + 3 won’t fix'], ['Олег Бабич', 4, '72% уходят в фикс'], ['Роман Василык', 3, '1 не воспр. + 2 won’t fix'], ['Максим Казанцев', 1, '95%+ берут в работу!']] }
    ],
    note: 'Дима Б. за 2026 год успел побывать в 11 разных очередях Яндекса, а Денис собрал больше всего резолюций «Не воспроизводится» (6×).'
  },
  morning_night: {
    kicker: 'БИОРИТМЫ • КТО ПЕРВЫЙ И ПОСЛЕДНИЙ',
    title: 'Жаворонки vs Вечерние стражи',
    tabs: [
      { id: 'morn', label: 'Утренние стартеры', rows: [['Максим Казанцев', 74, 'почти каждый 2-й день'], ['Дмитрий Борона', 45, ''], ['Олег Бабич', 16, ''], ['Денис Соловьёв', 13, ''], ['Дмитрий Прокудин', 11, ''], ['Роман Василык', 3, '']] },
      { id: 'eve', label: 'Вечерние стражи', rows: [['Олег Бабич', 36, '#1'], ['Дмитрий Борона', 35, '#2'], ['Дмитрий Прокудин', 31, '#3'], ['Денис Соловьёв', 27, ''], ['Максим Казанцев', 24, ''], ['Роман Василык', 9, '']] }
    ],
    note: 'Максим открывает смену, Олег и Дима Б. закрывают свет в чате вечером.'
  },
  helpers_thanks: {
    kicker: 'ВЗАИМОВЫРУЧКА • СКОРАЯ QA-ПОМОЩЬ',
    title: 'Главные решалы чата',
    tabs: [
      { id: 'fast', label: 'Ответы на «?»', rows: [['Дмитрий Прокудин', 266, '#1'], ['Максим Казанцев', 247, '#2'], ['Олег Бабич', 238, '#3'], ['Денис Соловьёв', 205, ''], ['Дмитрий Борона', 202, ''], ['Роман Василык', 68, '']] },
      { id: 'rcvd', label: '«Спасибо» получено', rows: [['Дмитрий Прокудин', 37, '#1 Решала'], ['Дмитрий Борона', 25, '#2'], ['Олег Бабич', 25, '#2'], ['Денис Соловьёв', 21, ''], ['Максим Казанцев', 19, ''], ['Роман Василык', 11, '']] },
      { id: 'given', label: '«Спасибо» сказано', rows: [['Дмитрий Борона', 54, '#1 благодарный'], ['Максим Казанцев', 33, '#2'], ['Денис Соловьёв', 16, ''], ['Дмитрий Прокудин', 16, ''], ['Олег Бабич', 15, ''], ['Роман Василык', 11, '']] }
    ],
    note: 'Посчитано по реальным быстрым ответам на вопросы в пределах 10 минут и благодарностям коллег сразу после ответа.'
  }
};

function renderInlineTop(rows, accentClass) {
  const max = Math.max(...rows.map(r => r[1]), 1);
  return `<div class="swiss-list">${rows.map(([name, val, sub], idx) => `
    <div class="swiss-bar-wrap">
      <div class="swiss-bar-head">
        <span>0${idx + 1} ${name}${sub ? ` <small style="opacity:0.6;font-weight:500">• ${sub}</small>` : ''}</span>
        <span class="swiss-bar-num">${typeof val === 'number' ? val.toLocaleString('ru-RU') : val}</span>
      </div>
      <div class="swiss-bar-track"><div class="swiss-bar-fill ${idx === 0 ? accentClass : ''}" style="width:${Math.max(10, Math.round((typeof val === 'number' ? val : 50) / max * 100))}%"></div></div>
    </div>`).join('')}</div>`;
}

function renderHeroCard(h) {
  const lightCls = h.light ? 'hero-poster-light' : '';
  return `
    <div class="hero-poster-card ${lightCls}" style="--hc:${h.color}">
      <div class="cobrand-bar">
        <div class="cobrand-logos">
          <span class="brand-pill lavka">
            <svg width="11" height="10" viewBox="0 0 24 22" fill="#fff" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            Яндекс Лавка
          </span>
          <span class="cobrand-x">×</span>
          <span class="brand-pill pro">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="#090a0c" aria-hidden="true"><path d="M2 2h12v12h-3V5H5v9H2V2z"/></svg>
            Яндекс Про
          </span>
        </div>
        <span class="cobrand-year">QA 2026</span>
      </div>
      <div class="trophy-stage">
        <div class="trophy-pill">${h.badge}</div>
        <div class="trophy-num ${h.numClass} glint-host">${h.heroNum}</div>
        <div class="trophy-ribbon"><span>${h.heroNumLabel}</span></div>
      </div>
      <div class="hero-overlay-bottom" style="margin-top:0">
        <div>
          <div class="hero-name-xl">${h.name}</div>
          <div class="hero-role-xl">${h.role}</div>
        </div>
        <div class="hero-metrics-strip">
          ${h.metrics.map(([v, l]) => `<div><div class="hm-v">${v}</div><div class="hm-l">${l}</div></div>`).join('')}
        </div>
        <div class="hero-quote-line">${h.quote}</div>
        <div class="card-actions interactive">
          <button class="card-btn nd-target" data-png="${h.id}">PNG 9:16</button>
          <button class="card-btn sec nd-target" data-dossier="${h.id}">Досье</button>
          <button class="card-btn sec" data-link="${h.id}">Ссылка</button>
        </div>
      </div>
    </div>
  `;
}

const OSC_SVG = `<svg viewBox="0 0 120 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><line x1="0" y1="12" x2="120" y2="12" stroke-opacity="0.35"/><path d="M0 12 Q8 2 16 12 T32 12 T48 12 T64 12 T80 12 T96 12 T112 12 T120 12"/></svg>`;

function posterHead(left, dateLines) {
  return `<div class="poster-head"><span>${left}</span><span class="poster-date">${dateLines}</span></div>`;
}

function heroWho(name, num) {
  return `<div class="hero-who-bar"><div class="hero-who-name">${name}</div><span class="hero-who-idx">${num} / 06</span></div>`;
}

function renderHeroGrid(attrName) {
  const palette = {
    maks:  { bg: '#b7ff00', fg: '#090a0c', num: '#090a0c', tag: '01 / ЗАДАЧИ' },
    oleg:  { bg: '#1d3bff', fg: '#ffffff', num: '#ffffff', tag: '02 / СКОРОСТЬ' },
    dimab: { bg: '#eceae2', fg: '#090a0c', num: '#d91e18', tag: '03 / ДЕЖУРСТВА' },
    dimap: { bg: '#d91e18', fg: '#fff4c2', num: '#fff4c2', tag: '04 / БАГХАНТЕР' },
    denis: { bg: '#111317', fg: '#ffffff', num: '#2cf5ff', tag: '05 / WMS & AI' },
    roma:  { bg: '#eceae2', fg: '#090a0c', num: '#090a0c', tag: '06 / СПИДРАН' }
  };
  return `<div class="cb-grid interactive nd-zone" style="margin-top:6px">
    ${Object.values(HERO_CARDS).map(h => {
      const p = palette[h.id] || { bg: '#111317', fg: '#fff', num: '#b7ff00', tag: h.badge };
      const parts = h.name.split(' ');
      return `<button class="cb-tile nd-target" style="--tbg:${p.bg};--tfg:${p.fg};--tnum:${p.num}" ${attrName}="${h.id}">
        <div class="cb-top">
          <span class="cb-idx">${p.tag}</span>
          <span class="cb-num">${h.heroNum}</span>
        </div>
        <div class="cb-bot">
          <div class="cb-name">${parts[0]}<br>${parts[1] || ''}</div>
          <div class="cb-sub">${h.role}</div>
        </div>
      </button>`;
    }).join('')}
  </div>`;
}

const SLIDES = [
  /* ===================== 0. 26.12 VORTEX SOUND GATE (КАЙФ!) ===================== */
  {
    world: 'w-gate', gate: true, fx: 'vortex', track: 'parallel', amb: 'rgba(183,255,0,0.08)',
    html: `
      <div class="gate-wrap">
        <div class="gate-icon">
          <div class="gate-ring"></div>
          <div class="gate-ring r2"></div>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B7FF00" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        </div>
        <div class="gate-title type-vapor">Включи звук</div>
        <p class="gate-sub">У каждой главы свой трек и свой ритм — со звуком эта история раскрывается совсем иначе.</p>
        <button class="gate-btn nd-target interactive" id="btnGateStart">Смотреть со звуком</button>
        <div class="gate-meta">QA ЛАВКА × ЯНДЕКС.ПРО • 26.12 EDITION</div>
      </div>
    `
  },

  /* ===================== 1. CLEAN MINIMAL COVER (БЕЗ ЛИШНЕГО!) ===================== */
  {
    world: 'w-art', tr: 'tr-iris', art: 'assets/cover_2026.jpg', track: 'parallel', amb: 'rgba(44,245,255,0.22)',
    html: `
      <div class="orbit-3d-wrap vinyl" aria-hidden="true">
        <div class="orbit-3d-ring">
          <svg class="orbit-sprite" viewBox="0 0 32 32" fill="none"><path d="M16 1L19.2 12.8L31 16L19.2 19.2L16 31L12.8 19.2L1 16L12.8 12.8L16 1Z" fill="#B7FF00"/></svg>
        </div>
      </div>
      <div style="margin-top:8px">
        <div class="eyebrow" style="color:#b7ff00;opacity:0.95">ЛАВКА × ЯНДЕКС.ПРО</div>
        <div class="big-title xl type-prism" style="font-size:70px;line-height:0.84">QA ИТОГИ<br>2026</div>
      </div>
      <div style="margin-top:auto">
        <button class="pill-cta nd-target interactive" id="btnStart">Погнали →</button>
      </div>
    `
  },

  /* ===================== 2. 10 711 (СОЧНЫЙ ПОП-ЖЁЛТЫЙ 26.12, ЧИСТЫЙ ПОСТЕР!) ===================== */
  {
    world: 'w-pop-yellow', tr: 'tr-flash', light: true, track: 'parallel', amb: 'rgba(255,214,10,0.28)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow" style="color:#090a0c;opacity:0.7">ТЕЛЕМОСТ • 26 МАРТА — 4 ДЕКАБРЯ</div>
        <div class="big-title sm">После переезда из Телеги мы не молчали ни дня</div>
        <div class="giant-num xl" style="font-size:128px;margin:2px 0 4px;text-shadow:4px 4px 0 rgba(224,24,31,0.85)" data-count="10711">10 711</div>
        <div class="marquee"><span>64 439 СЛОВ • 6 БОЕВЫХ QA • 145 РАБОЧИХ ДНЕЙ • 64 439 СЛОВ • 6 БОЕВЫХ QA • 145 РАБОЧИХ ДНЕЙ • </span></div>
        <p class="lead" style="margin-top:12px">
          Объём полноценного романа — только вместо глав про любовь тут «легли сборки», «чей курьер?» и «прод 500тит».
        </p>
        <button class="drill-btn dark nd-target interactive" data-sheet="chat_tops"><span class="drill-dot"></span>Топ-6 чата: сообщения, слова, смех →</button>
      </div>
    `
  },

  /* ===================== 3. ЧЕК ЛАВКИ (ТЁМНЫЙ МУАР + ЯРКАЯ КНОПКА!) ===================== */
  {
    world: 'w-moire', tr: 'tr-print', fx: 'moire', track: 'parallel', amb: 'rgba(183,255,0,0.16)',
    html: `
      <div style="margin:auto 0;display:flex;flex-direction:column">
        <div class="receipt" style="margin:0">
          <div class="rcp-head">
            <div class="rcp-logo">ЯНДЕКС ЛАВКА • QA</div>
            <div class="rcp-meta">ЧЕК ЗА 2026 ГОД • КАССА #06-PRO</div>
            <div class="rcp-meta">01.01.2026 — 04.12.2026</div>
          </div>
          <div class="rcp-row"><span>ЗАКРЫТО ЗАДАЧ В ТРЕКЕРЕ</span><strong>989 шт</strong></div>
          <div class="rcp-row"><span>СОЗДАНО ТИКЕТОВ И БАГОВ</span><strong>993 шт</strong></div>
          <div class="rcp-row"><span>ТИКЕТОВ НА РАДАРЕ</span><strong>3 466 шт</strong></div>
          <div class="rcp-row"><span>ЗАКРЫТО ДЬЮТОВ СТРИМА</span><strong>529 / 604</strong></div>
          <div class="rcp-row"><span>СМОУКОВ И РЕГРЕССОВ ПРОДА</span><strong>48 шт</strong></div>
          <div class="rcp-row"><span>НЕДЕЛЬ ДЕЖУРСТВ PRO</span><strong>29 нед</strong></div>
          <div class="rcp-row"><span>КРИТОВ И БЛОКЕРОВ ПОЙМАНО</span><strong>29 шт</strong></div>
          <div class="rcp-row"><span>ЭСКАЛАЦИЙ СМЕЖНИКАМ</span><strong>76 шт</strong></div>
          <div class="rcp-row"><span>СООБЩЕНИЙ В ВЫХОДНЫЕ</span><strong>1 шт</strong></div>
          <div class="rcp-total"><span>ИТОГО ЗА ГОД</span><span>0% ХАЛТУРЫ</span></div>
          <div class="barcode"></div>
          <div class="rcp-foot">СПАСИБО ЗА СМЕНУ • УВИДИМСЯ В 2027</div>
        </div>
        <button class="drill-btn loud nd-target interactive" style="align-self:center;margin-top:11px" data-sheet="receipt_tops"><span class="drill-dot"></span>Расшифровка чека: смоуки и дни →</button>
      </div>
    `
  },

  /* ===================== 4. УГАДАЙКА #1 (CHAOS ЧЁРНЫЙ + ЛАЙМ) ===================== */
  {
    world: 'w-chaos', tr: 'tr-slam', track: 'f1', amb: 'rgba(183,255,0,0.22)',
    html: `
      <div style="margin:auto 0">
        <div class="eyebrow">ИНТЕРАКТИВ • УГАДАЙКА #1</div>
        <div class="big-title type-vapor">В какой день недели наш чат буквально горит?</div>
        <div class="nd-badge"><span></span>ТАПНИ ПО ВАРИАНТУ ОТВЕТА</div>
        <div class="quiz-opts interactive nd-zone" data-quiz="q1">
          <button class="quiz-btn nd-target" data-ok="0"><span>Понедельник — все проснулись</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="0"><span>Среда — маленькая пятница</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="1"><span>Пятница — регресс и релиз!</span><span>→</span></button>
        </div>
        <div class="quiz-reveal" id="rev-q1">
          <b>В точку — ПЯТНИЦА (2 676 сообщений)!</b> На втором месте четверг (2 498), а самый тихий день недели — среда (1 517).
          <div class="quiz-next-hint">Тапни, чтобы листать дальше →</div>
        </div>
      </div>
    `
  },

  /* ===================== 5. 989 ЗАКРЫТЫХ (СОЧНЫЙ ЭЛЕКТРИК-КОБАЛЬТ + ЛИДЕР + 2-КОЛОНОЧНАЯ СЕТКА!) ===================== */
  {
    world: 'w-cobalt-full', tr: 'tr-curtain', track: 'f1', amb: 'rgba(33,70,255,0.34)',
    html: `
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:2px">
        <div class="giant-num md" style="margin:0;color:#b7ff00" data-count="989">989</div>
        <div style="text-align:right"><div class="eyebrow" style="margin:0">ТРЕКЕР 2026</div><div class="big-title sm" style="margin:0;font-size:28px">ЗАКРЫТЫХ<br>ЗАДАЧ</div></div>
      </div>
      <div class="leader-spotlight">
        <div><div class="eyebrow" style="color:#b7ff00;margin-bottom:2px">#01 АБСОЛЮТНЫЙ ЛИДЕР</div><div class="ls-name">Максим Казанцев</div><div class="ls-sub">Почти половина закрытых тикетов команды</div></div>
        <div class="ls-num glint-host">476</div>
      </div>
      <div class="rank-grid-5">
        <div class="rg-item"><div class="rg-who">02 Олег Бабич<small>138 в QA</small></div><div class="rg-val">146</div></div>
        <div class="rg-item"><div class="rg-who">03 Денис Соловьёв<small>132 в QA</small></div><div class="rg-val">116</div></div>
        <div class="rg-item"><div class="rg-who">04 Дима Прокудин<small>102 в QA</small></div><div class="rg-val">109</div></div>
        <div class="rg-item"><div class="rg-who">05 Дима Борона<small>82 в QA</small></div><div class="rg-val">86</div></div>
        <div class="rg-item wide"><div class="rg-who">06 Роман Василык<small>105 задач в QA-очереди • КПД ×3</small></div><div class="rg-val">56</div></div>
      </div>
      <button class="drill-btn nd-target interactive" data-sheet="tracker_qa"><span class="drill-dot"></span>Подробнее: зачёт по 725 QA-задачам →</button>
    `
  },

  /* ===================== 6. 993 СОЗДАНО / 3 466 В НАБЛЮДЕНИИ (ЯСНАЯ РАСШИФРОВКА!) ===================== */
  {
    world: 'w-paper', tr: 'tr-tilt', light: true, track: 'f1', amb: 'rgba(29,59,255,0.16)',
    html: `
      ${posterHead('ЯНДЕКС.ТРЕКЕР • ОХВАТ КОМАНДЫ', '04 12<br>26')}
      <div class="split-stats" style="margin-bottom:6px">
        <div class="split-box" style="background:#090a0c;color:#b7ff00;border-color:#090a0c"><div class="split-v" data-count="993">993</div><div class="split-l">тикетов завели сами</div></div>
        <div class="split-box"><div class="split-v type-cobalt" data-count="3466">3 466</div><div class="split-l">в наблюдении (followers)</div></div>
      </div>
      <p class="lead" style="font-size:11.5px;opacity:0.74;margin-bottom:4px">
        993 задачи и бага мы создали сами — а ещё за 3 466 тикетами следили как наблюдатели, чтобы правки и баги смежников не уехали в прод мимо нас.
      </p>
      <div class="swiss-list" style="margin-top:2px">
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>01 Максим Казанцев <small style="opacity:0.6">• 1 612 в наблюдении</small></span><span class="swiss-bar-num" style="color:#1d3bff">615</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill accent-cobalt" style="width:100%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>02 Дмитрий Борона <small style="opacity:0.6">• 363 в наблюдении</small></span><span class="swiss-bar-num">110</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:42%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>03 Дмитрий Прокудин <small style="opacity:0.6">• 406 в наблюдении</small></span><span class="swiss-bar-num">99</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:38%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>04 Денис Соловьёв <small style="opacity:0.6">• 461 в наблюдении (#2)</small></span><span class="swiss-bar-num">78</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:32%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>05 Олег Бабич <small style="opacity:0.6">• 451 в наблюдении (#3)</small></span><span class="swiss-bar-num">58</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:26%"></div></div></div>
        <div class="swiss-bar-wrap"><div class="swiss-bar-head"><span>06 Роман Василык <small style="opacity:0.6">• 173 в наблюдении</small></span><span class="swiss-bar-num">33</span></div><div class="swiss-bar-track"><div class="swiss-bar-fill" style="width:18%"></div></div></div>
      </div>
    `
  },

  /* ===================== 7. 29 НЕДЕЛЬ ДЕЖУРСТВ (АЛЫЙ ANXIETY + ПЛИТКИ ДЕЖУРНЫХ!) ===================== */
  {
    world: 'w-crimson-poster', tr: 'tr-flash', track: 'f1', amb: 'rgba(201,18,26,0.38)',
    html: `
      <div class="eyebrow" style="color:#fff000;opacity:0.95">БОЕВЫЕ ДЕЖУРСТВА • МАЙ — ДЕКАБРЬ</div>
      <div class="big-title" style="margin-bottom:4px">29 недель на передовой</div>
      <div class="tech-spec" style="margin:4px 0 8px"><span>529 / 604 ДЬЮТОВ ЗАКРЫТО (87.6%)</span>${OSC_SVG}</div>
      <div class="duty-tiles">
        <div class="dt-card top">
          <div><div class="dt-who" style="font-size:15px">01 Дмитрий Борона</div><div class="dt-sub">40 личных закрытий (#2)</div></div>
          <div class="dt-num">7 НЕД</div>
        </div>
        <div class="dt-card"><div class="dt-num" style="color:#fff000">6 НЕД</div><div class="dt-who">Олег Бабич</div><div class="dt-sub">10 личных закрытий</div></div>
        <div class="dt-card"><div class="dt-num" style="color:#fff000">6 НЕД</div><div class="dt-who">Денис Соловьёв</div><div class="dt-sub">56 дьютов найдено</div></div>
        <div class="dt-card"><div class="dt-num">5 НЕД</div><div class="dt-who">Максим Казанцев</div><div class="dt-sub">71 закрытие (#1!)</div></div>
        <div class="dt-card"><div class="dt-num">5 НЕД</div><div class="dt-who">Дима Прокудин</div><div class="dt-sub">60 дьютов (#1!)</div></div>
      </div>
      <button class="drill-btn nd-target interactive" style="border-color:#fff;background:rgba(255,255,255,0.16)" data-sheet="duty_closed"><span class="drill-dot"></span>Кто лично закрыл 139 дьютов →</button>
    `
  },

  /* ===================== 8. ГЛАВНЫЕ БАГХАНТЕРЫ (ЭХО 243 + ПОДИУМ + БЛОК 70% ВНИЗУ!) ===================== */
  {
    world: 'w-mint-pop', tr: 'tr-rise', light: true, track: 'f1', amb: 'rgba(0,223,148,0.3)',
    html: `
      <div class="echo-bg" aria-hidden="true"><span>243</span><span>243</span><span>243</span></div>
      <div class="eyebrow">ОХОТА НА БАГИ • 243 ДЬЮТА</div>
      <div class="big-title">Главные багхантеры года</div>
      <p class="lead" style="font-size:12px;opacity:0.8">Сколько инцидентов и багов каждый лично занёс в очередь дежурства</p>
      <div class="podium-grid" style="margin:10px 0 8px">
        <div class="pod-col">
          <div class="pod-num">56</div>
          <div class="pod-bar" style="height:132px;background:rgba(6,23,16,0.12)"><span class="pod-rank">#02</span><span class="pod-name">Денис<br>Соловьёв</span></div>
        </div>
        <div class="pod-col first">
          <div class="pod-num" style="color:#061710">60</div>
          <div class="pod-bar" style="height:166px"><span class="pod-rank">#01</span><span class="pod-name">Дмитрий<br>Прокудин</span></div>
        </div>
        <div class="pod-col">
          <div class="pod-num">54</div>
          <div class="pod-bar" style="height:116px;background:rgba(6,23,16,0.12)"><span class="pod-rank">#03</span><span class="pod-name">Дмитрий<br>Борона</span></div>
        </div>
      </div>
      <div class="pod-rest" style="margin-bottom:10px">
        <div class="pod-mini"><b>27</b><span>04 Олег</span></div>
        <div class="pod-mini"><b>25</b><span>05 Максим</span></div>
        <div class="pod-mini"><b>21</b><span>06 Роман</span></div>
      </div>
      <div class="share-box">
        <div class="share-top"><span style="color:#b7ff00">ТОП-3 = 170 ИЗ 243 ДЬЮТОВ</span><span>70%</span></div>
        <div class="share-bar"><div class="share-fill" style="width:70%"></div></div>
        <div class="share-note">Дима П., Денис и Дима Б. поймали 70% всех багов команды — разрыв между первым и третьим местом всего 6 тикетов!</div>
      </div>
    `
  },

  /* ===================== 9. БОСС-ФАЙТ 2026 (УБРАЛИ LINKIN PARK -> STAGE + NIGHT-FLASH HUD) ===================== */
  {
    world: 'w-art', tr: 'tr-glitch', art: 'assets/boss_crits.jpg', track: 'crown', amb: 'rgba(224,24,31,0.34)',
    html: `
      <div class="orbit-3d-wrap" aria-hidden="true">
        <div class="orbit-3d-ring">
          <svg class="orbit-sprite" viewBox="0 0 32 32" fill="none"><polygon points="16,2 22,16 16,30 10,16" fill="#FFE033" stroke="#FF1E2D" stroke-width="1.5"/></svg>
        </div>
      </div>
      <div class="cam-hud"><span class="cam-rec">REC • PROD SHIELD</span><span>ISO 3200 • 2026</span></div>
      <div style="margin-top:2px">
        <div class="big-title xl type-crimson">БОСС-ФАЙТ</div>
      </div>
      <div style="margin-top:auto">
        <div class="giant-num xl type-crimson glint-host" style="margin-bottom:2px" data-count="29">29</div>
        <div class="tech-spec"><span>КРИТОВ И БЛОКЕРОВ ОСТАНОВЛЕНО</span>${OSC_SVG}</div>
        <p class="lead" style="font-size:13px;opacity:0.88">
          Те самые баги, которые могли положить логин, сломать маршруты курьеров или оборвать поддержку — но не доехали до прода.
        </p>
      </div>
    `
  },

  /* ===================== 10. ГЛАВНЫЕ ПЕРЕХВАТЫ (БОКОВАЯ ТИПОГРАФИКА + FROSTED VERDICT ВНИЗУ!) ===================== */
  {
    world: 'w-glitter-violet', tr: 'tr-rise', track: 'crown', amb: 'rgba(130,115,255,0.3)',
    html: `
      <div class="side-rail" aria-hidden="true">CRITICAL</div>
      <div class="eyebrow" style="color:#00ff7b;opacity:0.92">ДОСКА СПАСЁННОГО ПРОДА</div>
      <div class="big-title sm">Главные перехваты года</div>
      <div class="ticket-stack">
        <div class="t-card"><div class="t-card-top"><span>Максим Казанцев</span><span class="t-tag">21× CRIT / BLK</span></div><div class="t-title">Абсолютный #1 по критам и блокерам релизов</div></div>
        <div class="t-card"><div class="t-card-top"><span>Дмитрий Борона</span><span class="t-tag lime">BLOCKER</span></div><div class="t-title">Поймал выброс из заказа при построении маршрута</div></div>
        <div class="t-card"><div class="t-card-top"><span>Роман Василык</span><span class="t-tag cyan">BLOCKER</span></div><div class="t-title">Остановил зависание Про при логине в рабочий парк</div></div>
        <div class="t-card"><div class="t-card-top"><span>Олег Бабич</span><span class="t-tag cobalt">CRITICAL</span></div><div class="t-title">Дожал фикс вложений в чате поддержки у смежников</div></div>
        <div class="t-card"><div class="t-card-top"><span>Денис Соловьёв</span><span class="t-tag">CRITICAL</span></div><div class="t-title">Поймал неразворачивание Про при автопринятии заказа</div></div>
      </div>
      <div class="frosted-verdict">
        <div class="fv-back">0 КРИТОВ В ПРОДЕ</div>
        <div class="fv-lens">ПЕРЕХВАЧЕНО ДО РЕЛИЗА</div>
        <div class="fv-sub">Все 29 критов и блокеров остановили на тестинге и смоуках.</div>
      </div>
    `
  },

  /* ===================== 11. ВСЮДУ СВОИ ЛЮДИ (ВСТРОЕННЫЕ ВКЛАДКИ ПРЯМО НА СЛАЙДЕ БЕЗ КНОПКИ!) ===================== */
  {
    world: 'w-cobalt-blur', tr: 'tr-curtain', light: true, track: 'crown', amb: 'rgba(29,59,255,0.24)',
    html: `
      <div class="side-rail" aria-hidden="true">TEAMS 26</div>
      <div class="big-title sm type-cobalt" style="margin-bottom:6px">Всюду свои люди</div>
      <div class="split-stats" style="margin:2px 0 6px">
        <div class="split-box" style="background:#090a0c;color:#b7ff00;border-color:#090a0c;padding:9px 11px"><div class="split-v" style="font-size:44px" data-count="76">76</div><div class="split-l">эскалаций смежникам</div></div>
        <div class="split-box" style="padding:9px 11px"><div class="split-v" style="font-size:44px;color:#1d3bff">11</div><div class="split-l">команд Яндекса (#1 Дима Б.)</div></div>
      </div>
      <div class="top-tabs interactive" data-top-group="queues-inline" style="margin:4px 0 8px">
        <button class="top-tab nd-target active" data-tab="q-teams">Очереди Яндекса</button>
        <button class="top-tab nd-target" data-tab="q-wontfix">«Не воспр.» + Won’t Fix</button>
      </div>
      <div class="top-panel active" id="q-teams">
        ${renderInlineTop([['Дима Б.', 11, 'Такси, Еда, Байки, Безоп.'], ['Максим', 7, 'Автотесты, Байки, Про'], ['Денис', 6, 'Такси, QC, Про'], ['Дима П.', 5, 'Такси, Поддержка, Про'], ['Олег', 4, 'Такси, Про'], ['Роман', 2, 'Лазерный фокус']], 'accent-cobalt')}
      </div>
      <div class="top-panel" id="q-wontfix">
        ${renderInlineTop([['Дима П.', 12, '4 не воспр. + 8 won’t fix'], ['Дима Б.', 9, '5 не воспр. + 4 won’t fix'], ['Денис', 9, '6 не воспр. (#1!)'], ['Олег', 4, '72% уходит в фикс'], ['Роман', 3, '1 не воспр. + 2 won’t fix'], ['Максим', 1, '95%+ берут в работу!']], 'accent-red')}
      </div>
    `
  },

  /* ===================== 12. 1 СООБЩЕНИЕ В ВЫХОДНЫЕ (ОК!) ===================== */
  {
    world: 'w-vortex', tr: 'tr-iris', fx: 'vortex', track: 'daylight', amb: 'rgba(255,255,255,0.08)',
    html: `
      ${posterHead('ДРАМА ГОДА • ВЫХОДНЫЕ', 'SAT /<br>SUN')}
      <div style="margin:auto 0;text-align:center">
        <p class="lead" style="margin:0 auto 10px;opacity:0.78">
          Среди 10 711 сообщений в Телемосте за субботы и воскресенья команда написала ровно...
        </p>
        <div class="giant-num xl type-prism" style="font-size:152px;margin:8px 0">1</div>
        <div class="serif-title" style="font-size:32px;color:#f4f3ee">одно сообщение.</div>
        <p style="font-family:var(--font-mono);font-size:10px;letter-spacing:0.08em;opacity:0.5;margin-top:14px">ТАПНИ СПРАВА, ЧТОБЫ УВИДЕТЬ КАКОЕ →</p>
      </div>
    `
  },

  /* ===================== 13. ЗДРАВСТВУЙТЕ (ОК!) ===================== */
  {
    world: 'w-chat', tr: 'tr-rise', track: 'daylight', amb: 'rgba(183,255,0,0.12)',
    html: `
      <div class="chat-hdr">
        <div class="chat-ava" style="background:#b7ff00;color:#060708">QA</div>
        <div><div style="font-weight:700;font-size:14px">QA Лавка • Телемост</div><div style="font-size:11px;opacity:0.55">Суббота, 28 марта 2026</div></div>
      </div>
      <div style="margin:auto 0">
        <div class="chat-stream">
          <div class="msg own" style="font-size:18px;padding:14px 18px;background:#b7ff00;color:#060708">
            <div class="msg-who" style="color:rgba(6,7,8,0.68)"><span>Дмитрий Борона</span><span class="msg-time">05:41 МСК</span></div>
            Здравствуйте
          </div>
        </div>
        <div style="margin-top:28px;border-top:1px solid rgba(255,255,255,0.14);padding-top:16px">
          <div class="big-title sm" style="color:#b7ff00">И всё. Тишина до понедельника.</div>
          <p class="lead" style="font-size:13.5px;opacity:0.78">
            99.99% сообщений — строго в будни. Официально самый здоровый work-life balance во всём Яндексе.
          </p>
        </div>
      </div>
    `
  },

  /* ===================== 14. УГАДАЙКА #2 (ОК!) ===================== */
  {
    world: 'w-chaos', tr: 'tr-slam', track: 'night', amb: 'rgba(183,255,0,0.2)',
    html: `
      ${posterHead('ИНТЕРАКТИВ • УГАДАЙКА #2', '04:11<br>МСК')}
      <div style="margin:auto 0">
        <div class="big-title sm">29 мая, 04:11 утра. Кто написал:</div>
        <div style="background:#b7ff00;color:#060708;padding:13px 15px;border-radius:10px;font-size:15px;font-weight:700;margin:8px 0">
          «Токен в 3 ночи — это как игра на опережение?)»
        </div>
        <div class="nd-badge"><span></span>НАЖМИ, ЧТОБЫ УГАДАТЬ АВТОРА</div>
        <div class="quiz-opts interactive nd-zone" data-quiz="q2">
          <button class="quiz-btn nd-target" data-ok="0"><span>Олег Бабич</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="1"><span>Роман Василык</span><span>→</span></button>
          <button class="quiz-btn nd-target" data-ok="0"><span>Дмитрий Прокудин</span><span>→</span></button>
        </div>
        <div class="quiz-reveal" id="rev-q2">
          <b>Это Роман Василык!</b> Поймал Максима с поличным в 4 утра — дальше легендарное продолжение диалога!
          <div class="quiz-next-hint">Тапни, чтобы открыть диалог →</div>
        </div>
      </div>
    `
  },

  /* ===================== 15. НОЧНАЯ СМЕНА 04:11 (SLOW-MO CINEMA • PINTEREST 26.12) ===================== */
  {
    world: 'w-slowmo', tr: 'tr-slowdrag', fx: 'slowmo', track: 'night', amb: 'rgba(255,30,45,0.28)',
    html: `
      <div class="slowmo-drift" style="display:flex;flex-direction:column;flex:1">
        <div class="poster-head" style="border-bottom:1px solid rgba(255,255,255,0.2);padding-bottom:6px;margin:12px 0 8px">
          <span style="color:#ff1e2d;letter-spacing:0.16em">● REC 04:11 МСК • 29 МАЯ</span>
          <span class="poster-date">SLOW-MO<br>SCENE 16</span>
        </div>
        <div class="big-title sm" style="margin-bottom:6px">Ночная смена</div>
        <p class="lead" style="font-size:11.5px;opacity:0.74;margin-bottom:10px">
          В 4 утра Максим скинул рабочий токен — а Роман оказался онлайн и решил выяснить, спит ли Макс вообще дома:
        </p>
        <div class="chat-stream zine-plate" style="margin:auto 0">
          <div class="msg">
            <div class="msg-who"><span>Роман Василык</span><span class="msg-time">04:11</span></div>
            Токен в 3 ночи — это как игра на опережение?)
          </div>
          <div class="msg">
            <div class="msg-who" style="color:#ffce4a"><span>Максим Казанцев</span><span class="msg-time">04:13</span></div>
            )) Спи давай)<br>это у вас 3 ночи, скинул как получил)
          </div>
          <div class="msg">
            <div class="msg-who"><span>Роман Василык</span><span class="msg-time">04:16</span></div>
            А ты в офисе спишь?
          </div>
          <div class="msg highlight">
            <div class="msg-who" style="color:#ffce4a"><span>Максим Казанцев</span><span class="msg-time">04:21</span></div>
            Дома пытаюсь)
          </div>
        </div>
      </div>
    `
  },

  /* ===================== 16. КАК ЖИЛА КОМАНДА (ПЕРЕДЕЛАЛИ СМЫСЛ И КОНТЕКСТ!) ===================== */
  {
    world: 'w-paper', tr: 'tr-rise', light: true, track: 'deadagain', amb: 'rgba(224,24,31,0.22)',
    html: `
      ${posterHead('ПУЛЬС ГОДА • КОГДА МЫ ГОРЕЛИ', '×2<br>ОСЕНЬ')}
      <div class="big-title sm">Как жила команда в 2026</div>
      <p class="lead" style="font-size:12px;opacity:0.78;margin-bottom:6px">
        Два графика из реального чата: видно священный обед в 13:00 и момент, когда осенью нагрузка выросла вдвое.
      </p>
      <div class="chart-block" style="margin:6px 0 10px">
        <div class="chart-cap"><span>ПО ЧАСАМ ДНЯ (МСК)</span><span style="color:#e0181f">ОБЕДНЫЙ ПРОВАЛ 13–14</span></div>
        <div class="vbars" id="chartHours" style="height:88px"></div>
      </div>
      <div class="chart-block" style="margin:6px 0 10px">
        <div class="chart-cap"><span>ПО МЕСЯЦАМ (2026)</span><span style="color:#e0181f">ОКТ–НОЯ: 4 391 СМС!</span></div>
        <div class="vbars" id="chartMonths" style="height:88px"></div>
      </div>
      <button class="drill-btn dark nd-target interactive" data-sheet="morning_night"><span class="drill-dot"></span>Кто открывал и закрывал день →</button>
    `
  },

  /* ===================== 17. 12 НОЯБРЯ • 329 (КАЙФ!) ===================== */
  {
    world: 'w-crimson-poster', tr: 'tr-flash', track: 'giveitall', amb: 'rgba(224,24,31,0.38)',
    html: `
      ${posterHead('ЭКСТРЕННЫЙ ВЫПУСК • ЧЕТВЕРГ', '12 11<br>2026')}
      <div style="margin:auto 0">
        <div class="big-title xl type-crimson">12 НОЯБРЯ</div>
        <div class="giant-num xl type-prism" data-count="329">329</div>
        <div class="tech-spec"><span>СООБЩЕНИЙ ЗА ОДИН ДЕНЬ • РЕКОРД</span>${OSC_SVG}</div>
        <p class="lead" style="font-size:13.5px;opacity:0.92;margin-top:8px">
          Легли тестовые сборки, все ушли регрессить на прод, бета качалась 26 минут, а в поддержке завелся ANR.
        </p>
      </div>
    `
  },

  /* ===================== 18. ХРОНИКА 12 НОЯБРЯ (CINEMA CRASH TIMELINE!) ===================== */
  {
    world: 'w-crimson-poster', tr: 'tr-glitch', track: 'giveitall', amb: 'rgba(224,24,31,0.38)',
    html: `
      <div class="poster-head" style="border-bottom:1px solid rgba(255,255,255,0.22);padding-bottom:6px;margin-bottom:6px">
        <span style="color:#fff000;letter-spacing:0.12em">● LIVE 12 НОЯБРЯ • 329 СМС</span>
        <span class="poster-date">09:15<br>ANR</span>
      </div>
      <div class="big-title sm" style="margin-bottom:4px">День, когда легли сборки</div>
      <p class="lead" style="font-size:11.5px;opacity:0.86;margin-bottom:8px">
        Команда пошла регрессить прямо на прод, а в поддержке вылез ANR:
      </p>
      <div class="chat-stream">
        <div class="msg" style="background:rgba(9,10,12,0.55);border-color:rgba(255,255,255,0.16)"><div class="msg-who"><span>Олег Бабич</span><span class="msg-time">09:18</span></div>а кинь плиз апк тестинга беты... снова на проде сидеть получается?</div>
        <div class="msg" style="background:rgba(9,10,12,0.55);border-color:rgba(255,255,255,0.16)"><div class="msg-who" style="color:#ffce4a"><span>Дмитрий Прокудин</span><span class="msg-time">09:30</span></div>а там тестовые сборки легли походу</div>
        <div class="msg own" style="background:#b7ff00;color:#060708"><div class="msg-who"><span>Дмитрий Борона</span><span class="msg-time">09:42</span></div>повзаимодействуйте с чатом поддержки, у меня аппка зависает (ANR)</div>
        <div class="msg" style="background:rgba(9,10,12,0.55);border-color:rgba(255,255,255,0.16)"><div class="msg-who" style="color:#ffce4a"><span>Максим Казанцев</span><span class="msg-time">10:01</span></div>чарлик наготове держи чтоб записать</div>
        <div class="msg highlight" style="background:#090a0c;color:#fff;border:1px solid #fff000"><div class="msg-who" style="color:#fff000"><span>Денис Соловьёв</span><span class="msg-time">10:33</span></div>попробовал, не крашнуло (но у меня и чат не загрузился)</div>
      </div>
    `
  },

  /* ===================== 19. ЗОЛОТЫЕ ДУЭТЫ (DIAGONAL PRISM THINK TWICE / SPREAD LOVE) ===================== */
  {
    world: 'w-rainbow', tr: 'tr-tilt', fx: 'rainbow', track: 'batidao', amb: 'rgba(227,28,88,0.28)',
    html: `
      <div class="eyebrow" style="color:#fff">ХИМИЯ КОМАНДЫ • ДИАЛОГИ &lt; 3 МИН</div>
      <div class="big-title sm type-tilt-prism" style="margin:2px 0 12px">Золотые дуэты чата</div>
      <div class="duo-stack">
        <div class="duo-card top"><div class="duo-pair">Максим ⇄ Олег<small>Главный тандем года</small></div><div class="duo-num">868</div></div>
        <div class="duo-card"><div class="duo-pair">Дима П. ⇄ Максим<small>Релизы и багхантинг</small></div><div class="duo-num" style="color:#fff">582</div></div>
        <div class="duo-card"><div class="duo-pair">Денис ⇄ Максим<small>Заказы и регресс</small></div><div class="duo-num" style="color:#fff">564</div></div>
        <div class="duo-card"><div class="duo-pair">Дима Б. ⇄ Олег<small>Дежурства и дебаг</small></div><div class="duo-num" style="color:#fff">542</div></div>
        <div class="duo-card"><div class="duo-pair">Денис ⇄ Олег<small>Смены и смоуки</small></div><div class="duo-num" style="color:#fff">433</div></div>
      </div>
      <button class="drill-btn loud nd-target interactive" data-sheet="helpers_thanks"><span class="drill-dot"></span>Топ-6: Решалы на «?» и «Спасибо» →</button>
    `
  },

  /* ===================== 20. ТОП-6 ЧАТА (GLITTER VIOLET + #1 SPOTLIGHT BANNER + SIDE RAIL) ===================== */
  {
    world: 'w-glitter-violet', tr: 'tr-curtain', track: 'amok', amb: 'rgba(130,115,255,0.28)',
    html: `
      <div class="side-rail" aria-hidden="true">CHAT 06</div>
      <div class="eyebrow" style="color:#00ff7b">ТЕЛЕМОСТ 2026 • ПОЛНЫЙ ЗАЧЁТ</div>
      <div class="big-title sm type-prism">Рейтинги нашего чата</div>
      <div class="top-tabs interactive" data-top-group="chat-top" style="margin:4px 0 8px">
        <button class="top-tab nd-target active" data-tab="t-msgs">Сообщения</button>
        <button class="top-tab nd-target" data-tab="t-laugh">Смех</button>
        <button class="top-tab nd-target" data-tab="t-help">Решалы «?»</button>
        <button class="top-tab nd-target" data-tab="t-links">Ссылки</button>
      </div>
      <div class="top-panel active" id="t-msgs">
        <div class="tab-hero-banner"><div><div class="thb-who">#1 Максим Казанцев</div><div class="thb-sub">23.7% всех сообщений чата</div></div><div class="thb-num glint-host">2 535</div></div>
        ${renderInlineTop([['Максим', 2535, '23.7%'], ['Олег', 2236, '20.9%'], ['Дима Б.', 1872, '17.5%'], ['Дима П.', 1764, '16.5%'], ['Денис', 1678, '15.7%'], ['Роман', 582, '5.4%']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-laugh">
        <div class="tab-hero-banner"><div><div class="thb-who">#1 Олег Бабич</div><div class="thb-sub">Главный генератор смеха в команде</div></div><div class="thb-num glint-host">120</div></div>
        ${renderInlineTop([['Олег', 120, '«хаха / ору»'], ['Дима Б.', 26, ''], ['Денис', 21, ''], ['Максим', 15, ''], ['Роман', 15, ''], ['Дима П.', 13, '']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-help">
        <div class="tab-hero-banner"><div><div class="thb-who">#1 Дмитрий Прокудин</div><div class="thb-sub">37 «спасибо» за быструю помощь</div></div><div class="thb-num glint-host">266</div></div>
        ${renderInlineTop([['Дима П.', 266, '37 «спасибо»'], ['Максим', 247, '19 «спасибо»'], ['Олег', 238, '25 «спасибо»'], ['Денис', 205, '21 «спасибо»'], ['Дима Б.', 202, '25 «спасибо»'], ['Роман', 68, '11 «спасибо»']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-links">
        <div class="tab-hero-banner"><div><div class="thb-who">#1 Максим Казанцев</div><div class="thb-sub">1 024 реплая и 173 ссылки</div></div><div class="thb-num glint-host">173</div></div>
        ${renderInlineTop([['Максим', 173, '1 024 реплая'], ['Дима Б.', 151, '458 реплаев'], ['Денис', 127, '245 реплаев'], ['Дима П.', 51, '240 реплаев'], ['Олег', 27, '634 реплая'], ['Роман', 18, '109 реплаев']], 'accent-yellow')}
      </div>
    `
  },

  /* ===================== 21. ЖАВОРОНКИ VS ВЕЧЕРНИЕ СТРАЖИ (VORTEX + AM/PM SPLIT HERO!) ===================== */
  {
    world: 'w-vortex', tr: 'tr-iris', fx: 'vortex', track: 'amok', amb: 'rgba(44,245,255,0.2)',
    html: `
      <div class="eyebrow" style="color:#2cf5ff">БИОРИТМЫ • КТО ОТКРЫВАЕТ И ЗАКРЫВАЕТ ЧАТ</div>
      <div class="big-title sm type-beam" style="margin-bottom:6px">Жаворонки vs Вечерние стражи</div>
      <div class="split-stats" style="margin:2px 0 6px">
        <div class="split-box accent" style="padding:8px 10px"><div class="split-v" style="font-size:40px">74</div><div class="split-l">☀️ УТРО • МАКСИМ</div></div>
        <div class="split-box" style="padding:8px 10px"><div class="split-v" style="font-size:40px;color:#2cf5ff">36</div><div class="split-l">🌙 ВЕЧЕР • ОЛЕГ</div></div>
      </div>
      <div class="top-tabs interactive" data-top-group="day-top" style="margin:4px 0 8px">
        <button class="top-tab nd-target active" data-tab="t-morn">☀️ Утро (первый в чате)</button>
        <button class="top-tab nd-target" data-tab="t-eve">🌙 Вечер (последний)</button>
      </div>
      <div class="top-panel active" id="t-morn">
        ${renderInlineTop([['Максим', 74, 'почти каждый 2-й день'], ['Дима Б.', 45, ''], ['Олег', 16, ''], ['Денис', 13, ''], ['Дима П.', 11, ''], ['Роман', 3, '']], 'accent-yellow')}
      </div>
      <div class="top-panel" id="t-eve">
        ${renderInlineTop([['Олег', 36, '#1 страж вечера'], ['Дима Б.', 35, 'в шаге от #1'], ['Дима П.', 31, ''], ['Денис', 27, ''], ['Максим', 24, ''], ['Роман', 9, '']], 'accent-yellow')}
      </div>
    `
  },

  /* ===================== 22. СЛОВАРЬ ГОДА (LANDSCAPE WAVE STACK!) ===================== */
  {
    world: 'w-chaos', tr: 'tr-slam', track: 'stagefull', amb: 'rgba(183,255,0,0.24)',
    html: `
      <div class="eyebrow">СЛОВАРЬ ГОДА • ИНТЕРАКТИВНЫЙ ТОП-6</div>
      <div class="wave-stack"><span>О ЧЁМ МЫ ГОВОРИЛИ</span><span>О ЧЁМ МЫ ГОВОРИЛИ</span><span>О ЧЁМ МЫ ГОВОРИЛИ</span></div>
      <div class="nd-badge"><span></span>ТАПНИ НА ЛЮБОЕ СЛОВО — УВИДИШЬ ТОП-6</div>
      <div class="word-wall interactive">
        <button class="ww-tag btn nd-target solid" data-word="заказ">заказ <small>419</small></button>
        <button class="ww-tag btn nd-target" data-word="прод">прод <small>197</small></button>
        <button class="ww-tag btn nd-target" data-word="курьер / кура">курьер / кура <small>180</small></button>
        <button class="ww-tag btn nd-target" data-word="лавка / склад">лавка / склад <small>163</small></button>
        <button class="ww-tag btn nd-target solid" data-word="дьют">дьют <small>139</small></button>
        <button class="ww-tag btn nd-target" data-word="слот / смена">слот / смена <small>136</small></button>
        <button class="ww-tag btn nd-target" data-word="500 / упал">500 / упал <small>126</small></button>
        <button class="ww-tag btn nd-target" data-word="тестинг">тестинг <small>106</small></button>
        <button class="ww-tag btn nd-target solid" data-word="ИИ / MCP / агент">ИИ / MCP / агент <small>96</small></button>
        <button class="ww-tag btn nd-target" data-word="аллюр / автотест">аллюр / автотест <small>70</small></button>
      </div>
      <p class="lead" style="font-size:12.5px;color:rgba(244,243,238,0.82);margin-top:auto">
        Главный тренд осени — <b style="color:#b7ff00">ИИ, MCP и агенты (96)</b>. Тапни на слово выше, чтобы увидеть кто писал его чаще всех.
      </p>
    `
  },

  /* ===================== 23. ЗАЛ СЛАВЫ (С РЕАЛЬНЫМИ ФОТО ГЕРОЕВ + DARK FAME!) ===================== */
  {
    world: 'w-obsidian', tr: 'tr-rise', track: 'young', amb: 'rgba(255,45,85,0.28)',
    html: `
      ${posterHead('ЗАЛ СЛАВЫ • РЕАКЦИИ КОМАНДЫ', 'HALL<br>FAME')}
      <div class="big-title sm">Самые залайканные фразы</div>
      <div class="quote-cards" style="margin-top:6px">
        <div class="q-card dark-fame q-ava-row"><img class="q-ava" src="assets/hero_oleg.jpg" alt="Олег" /><div><div class="q-text">«а такую причину можно написать в задачу почему я не могу ее делать?)))»</div><div class="q-meta"><span>Олег Бабич • 09.11</span><strong>♥ 5</strong></div></div></div>
        <div class="q-card dark-fame q-ava-row"><img class="q-ava" src="assets/hero_dimab.jpg" alt="Дима Б." /><div><div class="q-text">«смотрю, круто инструкция есть. а это оказывается моя»</div><div class="q-meta"><span>Дмитрий Борона • 14.10</span><strong>♥ 4</strong></div></div></div>
        <div class="q-card dark-fame q-ava-row"><img class="q-ava" src="assets/hero_dimap.jpg" alt="Дима П." /><div><div class="q-text">«на тикет посмотрел вроде ок — протестировано»</div><div class="q-meta"><span>Дмитрий Прокудин • 23.10</span><strong>♥ 4</strong></div></div></div>
        <div class="q-card dark-fame q-ava-row"><img class="q-ava" src="assets/hero_roma.jpg" alt="Роман" /><div><div class="q-text">«купить пива или выключить будильник на завтра? предпочитаю и то и другое»</div><div class="q-meta"><span>Роман Василык • 12.11</span><strong>♥ 4</strong></div></div></div>
        <div class="q-card dark-fame q-ava-row"><img class="q-ava" src="assets/hero_denis.jpg" alt="Денис" /><div><div class="q-text">«бюджетной иишкой подрабатываю»</div><div class="q-meta"><span>Денис Соловьёв • 28.09</span><strong>♥ 3</strong></div></div></div>
      </div>
    `
  },

  /* ===================== 24. КУНСТКАМЕРА БАГОВ 2026 (WE GO DOWN LIGHT BEAM!) ===================== */
  {
    world: 'w-moire', tr: 'tr-glitch', fx: 'moire', track: 'young', amb: 'rgba(44,245,255,0.2)',
    html: `
      <div class="eyebrow" style="color:#2cf5ff">ЯНДЕКС.ТРЕКЕР • РЕАЛЬНЫЕ НАХОДКИ</div>
      <div class="big-title sm type-beam">Кунсткамера багов 2026</div>
      <div class="ticket-stack">
        <div class="t-card"><div class="t-card-top"><span>Дмитрий Прокудин</span><span class="t-tag">ФОТОКОНТРОЛЬ</span></div><div class="t-title">Фото термосумки отправляется в ФК Селфи</div><div class="t-sub">Курьер фоткает сумку, а Про принимает её за лицо</div></div>
        <div class="t-card"><div class="t-card-top"><span>Денис Соловьёв</span><span class="t-tag lime">ЛИЧНЫЙ ТИКЕТ</span></div><div class="t-title">«погружение в ии» и пропавшая модалка «Вы точно отдали заказ?»</div></div>
        <div class="t-card"><div class="t-card-top"><span>Дмитрий Борона</span><span class="t-tag cyan">2× INVALID</span></div><div class="t-title">Два тестовых тикета «probe» + скидка на байк откатилась с 1 ₽ на 3 891 ₽</div></div>
        <div class="t-card"><div class="t-card-top"><span>Роман Василык</span><span class="t-tag cobalt">PIXEL HUNT</span></div><div class="t-title">Просвет карты под шторкой после нажатия на иконку Wi-Fi (iOS)</div></div>
        <div class="t-card"><div class="t-card-top"><span>Олег Бабич</span><span class="t-tag">ЭМУЛЯТОР</span></div><div class="t-title">На эмуляторном складе заказ за наличку зависает в ожидании платежа</div></div>
      </div>
    `
  },

  /* ===================== 25. NEW! СПИДРАН VS ВЫДЕРЖКА ГОДА (КОБАЛЬТ-ПОСТЕР!) ===================== */
  {
    world: 'w-cobalt-full', tr: 'tr-rise', track: 'young', amb: 'rgba(33,70,255,0.34)',
    html: `
      ${posterHead('ЯНДЕКС.ТРЕКЕР • РЕКОРДЫ СКОРОСТИ', '19.9М /<br>158Д')}
      <div class="big-title sm" style="margin-bottom:4px">Спидран vs Выдержка</div>
      <div class="top-tabs interactive" data-top-group="speed-top" style="margin:2px 0 8px">
        <button class="top-tab nd-target active" data-tab="t-fast">⚡ Спидран (мин)</button>
        <button class="top-tab nd-target" data-tab="t-long">🍷 Выдержка (дни)</button>
      </div>
      <div class="top-panel active" id="t-fast">
        <div class="ticket-stack">
          <div class="t-card"><div class="t-card-top"><span>01 Олег Бабич</span><span class="t-tag lime">19.9 МИН</span></div><div class="t-title">Миграция навигации Shifts Eats на yx_navigation</div></div>
          <div class="t-card"><div class="t-card-top"><span>02 Роман Василык</span><span class="t-tag cyan">23.2 МИН</span></div><div class="t-title">Ретест по модульному балансу на версии 13.69</div></div>
          <div class="t-card"><div class="t-card-top"><span>03 Дмитрий Борона</span><span class="t-tag cobalt">58.1 МИН</span></div><div class="t-title">Серый экран при открытии фото профиля курьера</div></div>
          <div class="t-card"><div class="t-card-top"><span>04 Максим Казанцев</span><span class="t-tag">63.6 МИН</span></div><div class="t-title">Восстановление компиляции iOS test setup</div></div>
        </div>
      </div>
      <div class="top-panel" id="t-long">
        <div class="ticket-stack">
          <div class="t-card"><div class="t-card-top"><span>01 Дмитрий Борона</span><span class="t-tag">158 ДНЕЙ</span></div><div class="t-title">В «Деньгах» не обновляется локализация после смены языка</div></div>
          <div class="t-card"><div class="t-card-top"><span>02 Дмитрий Прокудин</span><span class="t-tag cobalt">91 ДЕНЬ</span></div><div class="t-title">Протестировать интеграцию с пакетами</div></div>
          <div class="t-card"><div class="t-card-top"><span>03 Олег Бабич</span><span class="t-tag lime">81 ДЕНЬ</span></div><div class="t-title">Написать ТК на смены в кладанах (вечная классика QA!)</div></div>
          <div class="t-card"><div class="t-card-top"><span>04 Денис Соловьёв</span><span class="t-tag cyan">71 ДЕНЬ</span></div><div class="t-title">Отказ от старой вёрстки yx_ui_constructor</div></div>
        </div>
      </div>
    `
  },

  /* ===================== 26. NEW! ЧАСЫ ПИК В ТРЕКЕРЕ (КТО КОГДА ЗАВОДИТ ТИКЕТЫ!) ===================== */
  {
    world: 'w-chaos', tr: 'tr-tilt', track: 'young', amb: 'rgba(183,255,0,0.22)',
    html: `
      ${posterHead('ЯНДЕКС.ТРЕКЕР • БИОРИТМЫ СОЗДАНИЯ', '06:00<br>18:00')}
      <div class="big-title sm">Во сколько мы заводим тикеты</div>
      <div class="clock-list">
        <div class="clock-row" style="border-color:#b7ff00"><div class="clock-time" style="color:#b7ff00">06:00</div><div class="clock-info">Максим Казанцев<small>Пик в 6 утра МСК (16 тикетов), рекорд — 04:00!</small></div></div>
        <div class="clock-row"><div class="clock-time">08:00</div><div class="clock-info">Дмитрий Борона<small>Утренний и вечерний пики (08:00 и 16:00), рекорд — 23:00</small></div></div>
        <div class="clock-row"><div class="clock-time">12:00</div><div class="clock-info">Дмитрий Прокудин<small>27 тикетов ровно в полдень — главный обеденный охотник</small></div></div>
        <div class="clock-row"><div class="clock-time">12–16</div><div class="clock-info">Олег Бабич<small>Стабильно в рабочие часы, ни одного ночного тикета</small></div></div>
        <div class="clock-row"><div class="clock-time">17:00</div><div class="clock-info">Денис Соловьёв & Роман (18:00)<small>Приносят финальные баги ровно под закрытие дня</small></div></div>
      </div>
      <button class="drill-btn nd-target interactive" data-sheet="tracker_queues"><span class="drill-dot"></span>Кто чаще ловил «Не воспроизводится» →</button>
    `
  },

  /* ===================== 27. АКТ III: 6 ГЕРОЕВ (БЕЗ ТЕЛЕПОРТА — ИДЁМ ПО ПОРЯДКУ!) ===================== */
  {
    world: 'w-rainbow', tr: 'tr-iris', fx: 'rainbow', track: 'young', amb: 'rgba(183,255,0,0.2)',
    html: `
      <div style="margin:auto 0;text-align:center">
        <div class="eyebrow" style="color:#fff">АКТ III • ШЕСТЬ ИСТОРИЙ</div>
        <div class="big-title xl type-tilt-prism" style="margin:10px 0 18px">ТЕПЕРЬ ПРО<br>КАЖДОГО<br>ИЗ ШЕСТИ</div>
        <p class="lead" style="margin:0 auto 20px;opacity:0.9">
          Листай по порядку — у каждого свои рекорды в Трекере, проекты года, цитаты из чата и личный трек.
        </p>
        <div class="q-chips" style="justify-content:center">
          <span class="q-chip">01 Максим</span><span class="q-chip">02 Олег</span><span class="q-chip">03 Дима Б.</span><span class="q-chip">04 Дима П.</span><span class="q-chip">05 Денис</span><span class="q-chip">06 Роман</span>
        </div>
      </div>
    `
  },

  /* ===================== АКТ III: 6 ГЕРОЕВ × 3 СЛАЙДА (28–45) ===================== */

  /* --- 1. МАКСИМ КАЗАНЦЕВ (28–30) --- */
  {
    world: 'w-chaos', tr: 'tr-flash', track: 'domino', amb: 'rgba(183,255,0,0.28)',
    html: `
      ${heroWho('МАКСИМ КАЗАНЦЕВ', '01')}
      <div style="margin:auto 0">
        <div class="big-title sm">С него начинается рабочий день команды</div>
        <div class="giant-num xl type-3d-gloss" style="color:#b7ff00;margin:2px 0" data-count="476">476</div>
        <div class="tech-spec"><span>ЗАКРЫТЫХ ЗАДАЧ • 615 СОЗДАНО • 21 КРИТ</span>${OSC_SVG}</div>
        <p class="lead" style="color:rgba(244,243,238,0.88);margin-top:8px">
          #1 по закрытым задачам, #1 по сообщениям (2 535), 74 утра первым в чате и пик создания тикетов в <b style="color:#b7ff00">6 утра МСК</b>.
        </p>
      </div>
    `
  },
  {
    world: 'w-vitrium', tr: 'tr-curtain', light: true, track: 'domino', amb: 'rgba(255,204,0,0.22)',
    html: `
      ${heroWho('МАКСИМ КАЗАНЦЕВ', '01')}
      <div class="hero-pride-card" style="background:#090a0c;color:#b7ff00;border-color:#090a0c">
        <div class="hpc-k" style="color:#fff">ГЛАВНЫЙ ПРОРЫВ ГОДА</div>
        <div class="hpc-v">FULL_MOCK CI + AUTOHEAL + АГЕНТЫ</div>
        <div class="hpc-sub" style="color:rgba(244,243,238,0.8)">Перевёл автотесты и ночные прогоны Лавки на новый рельс — пока остальные спят.</div>
      </div>
      <div class="split-stats" style="margin:2px 0 8px">
        <div class="split-box" style="padding:9px 11px"><div class="split-v" style="font-size:38px;color:#1d3bff">71</div><div class="split-l">дьютов закрыл лично (#1)</div></div>
        <div class="split-box" style="padding:9px 11px"><div class="split-v" style="font-size:38px;color:#e0181f">95%+</div><div class="split-l">багов уходят в фикс</div></div>
      </div>
      <div class="q-card" style="margin-top:auto">
        <div class="q-text">«Я буквально не могу курсором двигать)) мешаю агенту»</div>
        <div class="q-meta"><span>Спидран iOS setup: 63.6 мин • 38 эскалаций (#1)</span><strong>06:00 ПИК</strong></div>
      </div>
    `
  },
  { world: HERO_CARDS.maks.world, tr: 'tr-slam', fx: HERO_CARDS.maks.fx, light: HERO_CARDS.maks.light, track: 'domino', amb: 'rgba(183,255,0,0.28)', html: renderHeroCard(HERO_CARDS.maks) },

  /* --- 2. ОЛЕГ БАБИЧ (31–33) --- */
  {
    world: 'w-cobalt-blur', tr: 'tr-curtain', light: true, track: 'rush', amb: 'rgba(29,59,255,0.32)',
    html: `
      ${heroWho('ОЛЕГ БАБИЧ', '02')}
      <div style="margin:auto 0">
        <div class="big-title sm">Молниеносная реакция команды</div>
        <div class="giant-num xl type-cobalt" style="margin:2px 0">18<span style="font-size:58px">СЕК</span></div>
        <div class="tech-spec"><span>МЕДИАНА ОТВЕТА • 1 157 ОТВЕТОВ &lt; 1 МИН</span>${OSC_SVG}</div>
        <p class="lead" style="margin-top:8px">
          Пока остальные только открывают тред, Олег уже проверил конфиги на тесте и проде — и закрыл задачу за <b>19.9 минуты</b> (#1 спидран года!).
        </p>
      </div>
    `
  },
  {
    world: 'w-moire', tr: 'tr-tilt', fx: 'moire', track: 'rush', amb: 'rgba(56,189,248,0.22)',
    html: `
      ${heroWho('ОЛЕГ БАБИЧ', '02')}
      <div class="big-title sm type-prism" style="margin-bottom:6px">Слоты, смоуки и рекорды</div>
      <div class="ticket-stack">
        <div class="t-card"><div class="t-card-top"><span>Проекты года</span><span class="t-tag cyan">146 ЗАДАЧ</span></div><div class="t-title">Слоты и навигация, BNGScaffold, командные цели и 11 смоуков прода (#1)</div></div>
        <div class="t-card"><div class="t-card-top"><span>Спидран года (#1!)</span><span class="t-tag lime">19.9 МИН</span></div><div class="t-title">Миграция навигации Shifts Eats на yx_navigation</div></div>
        <div class="t-card"><div class="t-card-top"><span>Выдержка</span><span class="t-tag">81 ДЕНЬ</span></div><div class="t-title">«Написать ТК на смены в кладанах» — вечная классика QA</div></div>
        <div class="t-card"><div class="t-card-top"><span>Голос чата</span><span class="t-tag cobalt">#1 ЮМОР</span></div><div class="t-title">90% всех «пупупу», 100% «ваще», 114 «хаха/ору» и 36 вечеров</div></div>
      </div>
    `
  },
  { world: HERO_CARDS.oleg.world, tr: 'tr-flash', fx: HERO_CARDS.oleg.fx, light: HERO_CARDS.oleg.light, track: 'rush', amb: 'rgba(29,59,255,0.28)', html: renderHeroCard(HERO_CARDS.oleg) },

  /* --- 3. ДМИТРИЙ БОРОНА (34–36) — HALFTONE WAVE + БУНКЕР БУТС --- */
  {
    world: 'w-halftone', tr: 'tr-glitch', fx: 'halftone', track: 'bunker', amb: 'rgba(232,52,20,0.42)',
    html: `
      ${heroWho('ДМИТРИЙ БОРОНА', '03')}
      <div style="margin:auto 0;text-align:center">
        <div style="font-family:var(--font-mono);font-size:10px;letter-spacing:0.1em;color:#ffce4a;margin-bottom:4px">FTSHSM • ТРЕК ГОДА (67×)</div>
        <div class="big-title xl type-tilt-prism" style="margin:4px 0 8px">БУНКЕР БУТС</div>
        <div class="giant-num xl type-liquid" style="margin:2px 0">7<span style="font-size:48px">НЕД</span></div>
        <div class="tech-spec"><span>#1 ПО ДЕЖУРСТВАМ • 11 ОЧЕРЕДЕЙ ЯНДЕКСА</span>${OSC_SVG}</div>
        <p class="lead" style="margin:6px auto 0;font-size:12.5px;opacity:0.92">
          <b>145 дней в чате (#1)</b>, <b>40 закрытых дьютов (#2)</b>, <b>77 разборов Charles/ADB</b> и рекорд выдержки — <b>158 дней</b>.
        </p>
      </div>
    `
  },
  {
    world: 'w-paper', tr: 'tr-rise', light: true, track: 'bunker', amb: 'rgba(224,24,31,0.24)',
    html: `
      ${heroWho('ДМИТРИЙ БОРОНА', '03')}
      <div class="editorial-band" style="margin:2px 0 10px">
        <div class="eb-left">
          <div class="eb-kicker">РЕКОРД ОХВАТА</div>
          <div class="eb-big">11<span>ОЧЕРЕДЕЙ</span></div>
        </div>
        <div class="eb-right">
          <div><b>58.1м</b><span>спидран фото</span></div>
          <div><b>158д</b><span>локаль «Денег»</span></div>
          <div><b>77×</b><span>Charles / ADB</span></div>
        </div>
      </div>
      <div class="t-card" style="background:#090a0c;color:#f4f3ee;border-color:#090a0c;margin-bottom:8px">
        <div class="t-card-top"><span style="color:#b7ff00">Вайбкодинг &amp; Пруфы</span><span class="t-tag lime">35 ВИДЕО</span></div>
        <div class="t-title" style="color:#fff">Навайбкодил скрипт выгрузки товаров Лавки, держал Рефералку 2.0, Яндекс Байки и Полку UI</div>
      </div>
      <div class="q-chips" style="margin:0 0 8px">
        <span class="q-chip">Рефералка 2.0</span><span class="q-chip">Яндекс Байки</span><span class="q-chip">Поддержка</span><span class="q-chip">Полка UI</span>
      </div>
      <div class="q-card" style="margin-top:auto">
        <div class="q-text">«Смотрю, круто инструкция есть — а это оказывается моя»</div>
        <div class="q-meta"><span>2 тикета «probe» (invalid) • 54 «спасибо» (#1)</span><strong>♥ 4</strong></div>
      </div>
    `
  },
  { world: HERO_CARDS.dimab.world, tr: 'tr-flash', fx: HERO_CARDS.dimab.fx, light: HERO_CARDS.dimab.light, track: 'bunker', amb: 'rgba(232,52,20,0.36)', html: renderHeroCard(HERO_CARDS.dimab) },

  /* --- 4. ДМИТРИЙ ПРОКУДИН (37–39) --- */
  {
    world: 'w-crimson-poster', tr: 'tr-slam', track: 'actor', amb: 'rgba(224,24,31,0.36)',
    html: `
      ${heroWho('ДМИТРИЙ ПРОКУДИН', '04')}
      <div style="margin:auto 0">
        <div class="big-title sm">Главный охотник на баги 2026</div>
        <div class="giant-num xl type-3d-gloss" style="color:#fff000;margin:2px 0" data-count="60">60</div>
        <div class="tech-spec"><span>ДЬЮТОВ ПОЙМАНО (#1) • 266 ОТВЕТОВ (#1)</span>${OSC_SVG}</div>
        <p class="lead" style="margin-top:8px;opacity:0.92">
          Плюс <b>37 «спасибо» от коллег (#1)</b>, <b>109 закрытых задач</b>, <b>10 смоуков</b> и абсолютный лаконизм — 26.7 символа на сообщение.
        </p>
      </div>
    `
  },
  {
    world: 'w-paper', tr: 'tr-curtain', light: true, track: 'actor', amb: 'rgba(255,90,54,0.22)',
    html: `
      ${heroWho('ДМИТРИЙ ПРОКУДИН', '04')}
      <div class="big-title sm" style="margin-bottom:6px">Фотосумка-селфи, МСР и полдень</div>
      <div class="ticket-stack">
        <div class="t-card"><div class="t-card-top"><span>Проекты года</span><span class="t-tag">PROQC / КАМЕРА</span></div><div class="t-title">ProQc, КИС АРТ (Дептранс), доверительная выдача и дока по MCP</div></div>
        <div class="t-card"><div class="t-card-top"><span>Баг года</span><span class="t-tag cobalt">ФК СЕЛФИ</span></div><div class="t-title">Поймал баг, где фото термосумки улетало в ФК Селфи + «Пасхалка на карте аренды»</div></div>
        <div class="t-card"><div class="t-card-top"><span>Ритм Трекера</span><span class="t-tag lime">12:00 ПИК</span></div><div class="t-title">27 тикетов ровно в полдень • спидран 86.6 мин • выдержка 91 день</div></div>
      </div>
      <p class="lead" style="margin-top:auto;font-size:12.5px;border-left:2.5px solid #e0181f;padding-left:10px">
        «на тикет посмотрел вроде ок — протестировано» (♥4) и «я отменил заказ и он собрался 👍».
      </p>
    `
  },
  { world: HERO_CARDS.dimap.world, tr: 'tr-flash', fx: HERO_CARDS.dimap.fx, light: HERO_CARDS.dimap.light, track: 'actor', amb: 'rgba(224,24,31,0.34)', html: renderHeroCard(HERO_CARDS.dimap) },

  /* --- 5. ДЕНИС СОЛОВЬЁВ (40–42) --- */
  {
    world: 'w-moire', tr: 'tr-iris', fx: 'moire', track: 'propionate', amb: 'rgba(44,245,255,0.24)',
    html: `
      ${heroWho('ДЕНИС СОЛОВЬЁВ', '05')}
      <div style="margin:auto 0">
        <div class="big-title sm">Энциклопедия заказов и WMS</div>
        <div class="giant-num xl type-beam" style="margin:2px 0" data-count="316">316</div>
        <div class="tech-spec"><span>ТРЕДОВ ПО WMS И ЗАКАЗАМ (#1)</span>${OSC_SVG}</div>
        <p class="lead" style="margin-top:8px;opacity:0.9">
          159 по дарксторам + 157 по заказам/слотам, <b>461 тикет в наблюдении (#2)</b>, <b>56 дьютов (#2)</b> и 6 недель дежурств.
        </p>
      </div>
    `
  },
  {
    world: 'w-obsidian', tr: 'tr-rise', track: 'propionate', amb: 'rgba(44,245,255,0.28)',
    html: `
      ${heroWho('ДЕНИС СОЛОВЬЁВ', '05')}
      <div class="big-title sm" style="margin-bottom:8px">Заказы, слоты и <span style="color:#2cf5ff">«погружение в ии»</span></div>
      <div class="bento-2" style="margin-bottom:8px">
        <div class="bento-box dark-cyan">
          <div class="bb-k">WMS &amp; СЛОТЫ</div>
          <div class="bb-v">316</div>
          <div class="bb-s">тредов (#1): бонусы, QC-пуши, EdgeToEdge, диплинки</div>
        </div>
        <div class="bento-box dark-amber">
          <div class="bb-k">РЕЗОЛЮЦИЯ #1</div>
          <div class="bb-v">6×</div>
          <div class="bb-s">«Не воспроизводится» + 71 день выдержки</div>
        </div>
      </div>
      <div class="t-card" style="background:rgba(44,245,255,0.08);border-color:rgba(44,245,255,0.38);margin-bottom:8px">
        <div class="t-card-top"><span style="color:#2cf5ff">Мем-тикеты года</span><span class="t-tag cyan">AI + КРИТ</span></div>
        <div class="t-title" style="color:#fff">Личный тикет «погружение в ии», пропавшая модалка «Вы точно отдали заказ?» и крит автопринятия</div>
      </div>
      <div class="q-card" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.16);color:#fff;margin-top:auto">
        <div class="q-text" style="color:#fff">«бюджетной иишкой подрабатываю» &amp; «я себе всех курьеров заказами заблочил)»</div>
        <div class="q-meta" style="color:rgba(255,255,255,0.65)"><span>144 дня в чате (#2) • пик в 17:00 МСК</span><strong style="color:#2cf5ff">♥ 5</strong></div>
      </div>
    `
  },
  { world: HERO_CARDS.denis.world, tr: 'tr-tilt', fx: HERO_CARDS.denis.fx, light: HERO_CARDS.denis.light, track: 'propionate', amb: 'rgba(44,245,255,0.26)', html: renderHeroCard(HERO_CARDS.denis) },

  /* --- 6. РОМАН ВАСИЛЫК (43–45) --- */
  {
    world: 'w-chaos', tr: 'tr-curtain', track: 'invisible', amb: 'rgba(183,255,0,0.3)',
    html: `
      ${heroWho('РОМАН ВАСИЛЫК', '06')}
      <div style="margin:auto 0">
        <div class="big-title sm">Минимум шума. Максимум попаданий.</div>
        <div class="giant-num xl type-liquid" style="color:#b7ff00;margin:2px 0">18<span style="font-size:52px">/100</span></div>
        <div class="tech-spec"><span>ЗАДАЧ НА 100 СМС • КПД ×3 (#1)</span>${OSC_SVG}</div>
        <p class="lead" style="color:rgba(244,243,238,0.88);margin-top:8px">
          Почти в <b style="color:#b7ff00">3 раза выше среднего по команде</b>: 105 QA-задач, 21 дьют, спидран за 23.2 минуты и блокер логина.
        </p>
      </div>
    `
  },
  {
    world: 'w-vortex', tr: 'tr-iris', fx: 'vortex', track: 'invisible', amb: 'rgba(183,255,0,0.2)',
    html: `
      ${heroWho('РОМАН ВАСИЛЫК', '06')}
      <div class="split-stats" style="margin:4px 0 8px">
        <div class="split-box accent" style="padding:9px 11px"><div class="split-v" style="font-size:40px">23.2м</div><div class="split-l">спидран (#2 команды!)</div></div>
        <div class="split-box" style="padding:9px 11px"><div class="split-v" style="font-size:40px;color:#2cf5ff">8.9</div><div class="split-l">слов на смс (топ-сигнал)</div></div>
      </div>
      <div class="t-card" style="margin-bottom:8px"><div class="t-card-top"><span>Проекты &amp; Pixel-Hunt</span><span class="t-tag cyan">BNG + WI-FI</span></div><div class="t-title">Миграция UI на BNG, заправки, «Оставить у двери» и просвет карты под шторкой от иконки Wi-Fi</div></div>
      <div class="t-card" style="border-color:#b7ff00;margin-top:auto"><div class="t-card-top"><span>Цитата 12 ноября</span><span class="t-tag lime">♥ 4</span></div><div class="t-title">«купить пива или выключить будильник на завтра? предпочитаю и то и другое»</div></div>
    `
  },
  { world: HERO_CARDS.roma.world, tr: 'tr-flash', fx: HERO_CARDS.roma.fx, light: HERO_CARDS.roma.light, track: 'invisible', amb: 'rgba(183,255,0,0.26)', html: renderHeroCard(HERO_CARDS.roma) },

  /* ===================== АКТ IV: ГРАНД-ФИНАЛ (46–47) ===================== */
  {
    world: 'w-paper', tr: 'tr-rise', light: true, track: 'letithappen', amb: 'rgba(29,59,255,0.22)',
    html: `
      ${posterHead('КОМАНДА 2026 • ЛАВКА × ЯНДЕКС.ПРО', '06 /<br>06')}
      <div class="big-title sm" style="margin-bottom:2px">6 человек, которые держали прод</div>
      <div class="nd-badge dark" style="margin-bottom:4px"><span></span>ТАПНИ ПО КАРТОЧКЕ ДЛЯ PNG 9:16</div>
      ${renderHeroGrid('data-jump-hero')}
    `
  },
  {
    world: 'w-rainbow', tr: 'tr-iris', fx: 'rainbow', track: 'letithappen', amb: 'rgba(227,28,88,0.34)',
    html: `
      ${posterHead('2026 → 2027 • РАСПАКОВКА ЗАВЕРШЕНА', '26.12<br>END')}
      <div style="margin:auto 0;text-align:center">
        <div class="big-title xl type-prism">ЛЕГЕНДАРНЫЙ<br>ГОД, КОМАНДА!</div>
        <p class="lead" style="margin:12px auto 22px;font-size:13.5px;opacity:0.9">
          Пусть в 2027-м тестинг не падает, сборки качаются за 3 секунды, 500-ки обходят стороной, а агенты делают всю рутину за нас.
        </p>
        <div style="display:flex;flex-direction:column;gap:9px">
          <button class="pill-cta interactive" id="btnShareAll">Скопировать тизер со ссылкой</button>
          <button class="pill-cta ghost interactive" id="btnToHeroes">К коллекционным карточкам</button>
          <button class="pill-cta ghost interactive" id="btnRestart">Смотреть с 1-го слайда</button>
        </div>
      </div>
    `
  }
];
