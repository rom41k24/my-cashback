// Данные по умолчанию (если нет в localStorage)
const DEFAULT_CARDS = [
  {
    id: "yandex",
    name: "Яндекс Карта",
    bankClass: "yandex",
    bankName: "ЯНДЕКС БАНК",
    cardType: "Плюс",
    network: "mir",
    categories: [
      { name: "Городской транспорт", value: 10 },
      { name: "Супермаркеты", value: 5 },
      { name: "Кафе, бары и рестораны", value: 3 },
      { name: "Яндекс Такси", value: 3 },
      { name: "Все покупки", value: 2 }
    ]
  },
  {
    id: "mts_debit",
    name: "МТС Банк (дебет)",
    bankClass: "mts",
    bankName: "МТС БАНК",
    cardType: "Дебетовая",
    network: "visa",
    categories: [
      { name: "Wildberries", value: 7 },
      { name: "Стоматология", value: 7 },
      { name: "Выставки и музеи", value: 5 },
      { name: "Путешествия", value: 5 },
      { name: "Все покупки", value: 1 }
    ]
  },
  {
    id: "mts_credit",
    name: "МТС Банк (кредит)",
    bankClass: "mts",
    bankName: "МТС БАНК",
    cardType: "Кредитная",
    network: "mastercard",
    categories: [
      { name: "Супермаркеты", value: 5 },
      { name: "Рестораны и доставка еды", value: 3 },
      { name: "Фастфуд", value: 3 },
      { name: "Одежда", value: 3 },
      { name: "Детские товары", value: 3 },
      { name: "Все покупки", value: 1 }
    ]
  },
  {
    id: "tinkoff",
    name: "Т-Банк",
    bankClass: "tinkoff",
    bankName: "Т-БАНК",
    cardType: "Black",
    network: "mir",
    categories: [
      { name: "Подарки и творчество", value: 5 },
      { name: "Спорттовары", value: 5 },
      { name: "Цветы", value: 5 },
      { name: "Все покупки", value: 1 }
    ]
  },
  {
    id: "alfa",
    name: "Альфа-Банк",
    bankClass: "alfa",
    bankName: "АЛЬФА-БАНК",
    cardType: "Classic",
    network: "visa",
    categories: [
      { name: "Флаувау", value: 30 },
      { name: "Пятёрочка (от 1000 ₽)", value: 4 },
      { name: "Все покупки", value: 1 }
    ]
  },
  {
    id: "vtb",
    name: "ВТБ",
    bankClass: "vtb",
    bankName: "ВТБ",
    cardType: "Дебетовая",
    network: "mir",
    categories: [
      { name: "Подружка", value: 15 },
      { name: "МЕДСИ", value: 10 },
      { name: "Дом и ремонт", value: 5 },
      { name: "Электроника", value: 3 }
    ]
  }
];

const DEFAULT_SUBSCRIPTIONS = [
  {
    id: "sub_1",
    name: "Яндекс Плюс",
    cost: 299,
    period: "monthly",
    date: "2026-06-25",
    cardId: "yandex"
  },
  {
    id: "sub_2",
    name: "Telegram Premium",
    cost: 329,
    period: "monthly",
    date: "2026-06-18",
    cardId: "tinkoff"
  },
  {
    id: "sub_3",
    name: "Фитнес-клуб",
    cost: 2500,
    period: "monthly",
    date: "2026-06-15",
    cardId: "mts_credit"
  }
];

const DEFAULT_PAYMENTS = [
  {
    id: "pay_1",
    type: "credit",
    name: "Кредитка Т-Банк",
    amount: 15000,
    date: "2026-06-25",
    note: "Минимальный платеж без %"
  },
  {
    id: "pay_2",
    type: "debt",
    name: "Игорь (вернет долг)",
    amount: 5000,
    date: "2026-06-20",
    note: "За аренду дачи"
  },
  {
    id: "pay_3",
    type: "savings",
    name: "Вклад Альфа-Банк",
    amount: 100000,
    date: "2026-07-15",
    note: "Закрытие счета под 18%"
  }
];

// Справочник MCC кодов и их привязка к категориям
const MCC_DIRECTORY = {
  "5411": { name: "Супермаркеты", desc: "Бакалейные магазины, супермаркеты, универсамы, сетевые продуктовые", categories: ["супермаркеты", "продукты", "дикси доставка", "пятёрочка (от 1000 ₽)"] },
  "5499": { name: "Разные продовольственные магазины", desc: "Специализированные продуктовые, рынки, кондитерские, фермерские лавки", categories: ["супермаркеты", "продукты"] },
  "5814": { name: "Фастфуд", desc: "Рестораны быстрого обслуживания, закусочные, пиццерии, кофейни, бургерные", categories: ["фастфуд", "кафе и рестораны", "кафе, бары и рестораны", "рестораны и доставка еды", "еда и деливери"] },
  "5812": { name: "Рестораны и кафе", desc: "Места общественного питания, рестораны, бары, кафе с полным обслуживанием", categories: ["рестораны и доставки", "кафе и рестораны", "кафе, бары и рестораны", "рестораны и доставка еды", "еда и деливери"] },
  "5813": { name: "Бары и ночные клубы", desc: "Питейные заведения, таверны, бары, дискотеки, ночные клубы", categories: ["рестораны и доставки", "кафе, бары и рестораны", "развлечения"] },
  "4121": { name: "Такси", desc: "Услуги такси, трансферы, каршеринг, лимузины", categories: ["такси", "яндекс такси", "такси (суперкешбэк)", "транспорт"] },
  "5541": { name: "Заправки (АЗС)", desc: "Станции техобслуживания, продажа топлива, АЗС с персоналом", categories: ["заправки", "авто"] },
  "5542": { name: "Автоматические АЗС", desc: "Автоматические топливозаправочные терминалы самообслуживания", categories: ["заправки", "авто"] },
  "5912": { name: "Аптеки", desc: "Аптеки, продажа лекарств, рецептурных препаратов и оптики", categories: ["аптеки", "здоровье"] },
  "8021": { name: "Стоматология", desc: "Стоматологические клиники, дантисты, ортодонты", categories: ["стоматология", "медси", "здоровье"] },
  "5691": { name: "Одежда и обувь", desc: "Магазины мужской и женской одежды, розничная торговля гардеробом", categories: ["одежда", "одежда и обувь", "шопинг в городе"] },
  "5621": { name: "Женская одежда", desc: "Специализированные бутики женской одежды и аксессуаров", categories: ["одежда", "одежда и обувь", "шопинг в городе"] },
  "5651": { name: "Семейная одежда", desc: "Магазины одежды для всей семьи, универмаги одежды", categories: ["одежда", "одежда и обувь", "шопинг в городе"] },
  "5661": { name: "Обувные магазины", desc: "Магазины обуви, галантереи и средств по уходу за обувью", categories: ["одежда", "одежда и обувь", "шопинг в городе"] },
  "5941": { name: "Спорттовары", desc: "Магазины спортивного оборудования, инвентаря, одежды и обуви", categories: ["спорттовары", "спортивные товары", "одежда", "одежда и обувь"] },
  "5977": { name: "Косметика и парфюмерия", desc: "Магазины косметики, парфюмерии, гигиены и бьюти-товаров", categories: ["красота", "подружка"] },
  "7230": { name: "Салоны красоты", desc: "Парикмахерские, спа-центры, косметологические салоны, маникюр", categories: ["красота"] },
  "7991": { name: "Выставки и музеи", desc: "Музеи, художественные галереи, туристические достопримечательности, выставки", categories: ["выставки и музеи", "развлечения"] },
  "7996": { name: "Парки развлечений", desc: "Аттракционы, парки развлечений, выставки, карнававы", categories: ["выставки и музеи", "развлечения"] },
  "7832": { name: "Кинотеатры", desc: "Прокат и показ кинофильмов, кинотеатры", categories: ["развлечения", "кино"] },
  "4111": { name: "Общественный транспорт", desc: "Пригородные электрички, метро, автобусы, трамваи, троллейбусы", categories: ["городской транспорт", "транспорт"] },
  "4112": { name: "Пассажирские ж/д билеты", desc: "Железнодорожные билеты, кассы вокзалов (РЖД)", categories: ["ж/д билеты", "жд-билеты", "альфа-тревел", "путешествия"] },
  "4511": { name: "Авиалинии", desc: "Покупка авиабилетов, регулярные и чартерные рейсы, авиакомпании", categories: ["альфа-тревел", "путешествия", "отели"] },
  "7011": { name: "Отели и гостиницы", desc: "Аренда жилья, гостиницы, хостелы, мотели, кемпинги", categories: ["альфа-тревел", "отели", "путешествия"] },
  "5200": { name: "Товары для дома и ремонта", desc: "Магазины строительных материалов, Leroy Merlin, OBI, крепеж", categories: ["дом и ремонт"] },
  "5712": { name: "Мебель и декор", desc: "Магазины мебели, фурнитуры, штор, ковров и домашнего декора", categories: ["дом и ремонт"] },
  "5992": { name: "Флористика и цветы", desc: "Доставка цветов, цветочные салоны, букеты, растения", categories: ["цветы", "флаувау"] },
  "5945": { name: "Игрушки и хобби", desc: "Магазины детских игрушек, настольных игр, товаров для хобби", categories: ["детские товары*", "детские товары"] },
  "5942": { name: "Книжные магазины", desc: "Продажа книг, журналов, учебников, канцелярии", categories: ["книги"] },
  "5995": { name: "Зоомагазины", desc: "Продажа кормов, аксессуаров и товаров для домашних животных", categories: ["зоотовары"] }
};

// Типичные MCC коды для известных сетей и сервисов
const STORE_MCCS = {
  "магнит": "5411 (Супермаркеты)",
  "пятерочка": "5411 (Супермаркеты)",
  "пятёрочка": "5411 (Супермаркеты)",
  "ашан": "5411 (Супермаркеты)",
  "вкусвилл": "5411, 5499 (Супермаркеты / Продукты)",
  "дикси": "5411 (Супермаркеты)",
  "лента": "5411 (Супермаркеты)",
  "перекресток": "5411 (Супермаркеты)",
  "метро": "5411 (Супермаркеты)",
  "окей": "5411 (Супермаркеты)",
  "яндекс го": "4121 (Такси)",
  "uber": "4121 (Такси)",
  "yandex go": "4121 (Такси)",
  "додо": "5814 (Фастфуд)",
  "макдоналдс": "5814 (Фастфуд)",
  "вкусно и точка": "5814 (Фастфуд)",
  "kfc": "5814 (Фастфуд)",
  "ростикс": "5814 (Фастфуд)",
  "бургер кинг": "5814 (Фастфуд)",
  "самокат": "5411 (Супермаркеты)",
  "яндекс еда": "5812, 5814 (Рестораны / Доставка)",
  "дикси-доставка": "5411 (Супермаркеты)",
  "зоозавр": "5995 (Зоомагазины)",
  "четыре лапы": "5995 (Зоомагазины)",
  "леруа": "5200 (Строительные материалы)",
  "leroy": "5200 (Строительные материалы)",
  "оби": "5200 (Строительные материалы)",
  "obi": "5200 (Строительные материалы)",
  "спортмастер": "5941 (Спорттовары)",
  "wildberries": "5691, 5945 (Одежда / Игрушки)",
  "вайлдберриз": "5691, 5945 (Одежда / Игрушки)",
  "вайлдберис": "5691, 5945 (Одежда / Игрушки)",
  "ozon": "5691, 5945 (Одежда / Игрушки)",
  "озон": "5691, 5945 (Одежда / Игрушки)",
  "флаувау": "5992 (Флористика и цветы)",
  "flowwow": "5992 (Флористика и цветы)",
  "аптека.ру": "5912 (Аптеки)",
  "ригла": "5912 (Аптеки)"
};

// Словарь синонимов и брендов для умного поиска по категориям
const SYNONYMS_MAP = {
  // Продукты / Супермаркеты
  "магнит": ["супермаркеты", "продукты"],
  "пятерочка": ["пятёрочка (от 1000 ₽)", "супермаркеты", "продукты"],
  "пятёрочка": ["пятёрочка (от 1000 ₽)", "супермаркеты", "продукты"],
  "ашан": ["супермаркеты", "продукты"],
  "вкусвилл": ["супермаркеты", "продукты"],
  "дикси": ["дикси доставка", "дикси-доставка", "супермаркеты", "продукты"],
  "лента": ["супермаркеты", "продукты"],
  "перекресток": ["супермаркеты", "продукты"],
  "метро": ["супермаркеты", "продукты"],
  "окей": ["супермаркеты", "продукты"],
  "продукты": ["супермаркеты", "продукты", "пятёрочка (от 1000 ₽)"],
  "еда": ["супермаркеты", "фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "дикси доставка", "дикси-доставка", "еда и деливери", "яндекс еда и деливери"],
  
  // Общепит / Рестораны
  "бургер": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "еда и деливери", "яндекс еда и деливери"],
  "макдоналдс": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "вкусно и точка": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "kfc": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "ростикс": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "додо": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "пицца": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "еда и деливери", "яндекс еда и деливери"],
  "кафе": ["кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "фастфуд"],
  "ресторан": ["кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "бар": ["кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "кофе": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "кофейня": ["фастфуд", "кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки"],
  "суши": ["кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "еда и деливери", "яндекс еда и деливери"],
  "роллы": ["кафе, бары и рестораны", "рестораны и доставка еды", "рестораны и доставки", "еда и деливери", "яндекс еда и деливери"],
  "деливери": ["еда и деливери", "яндекс еда и деливери", "рестораны и доставка еды", "рестораны и доставки"],
  "доставка": ["еда и деливери", "дикси доставка", "рестораны и доставка еды", "рестораны и доставки", "дикси-доставка", "яндекс доставка", "яндекс еда и деливери", "флаувау"],
  "яндекс доставка": ["яндекс доставка", "доставка"],
  "яндекс лавка": ["яндекс лавка", "продукты", "супермаркеты"],
  "лавка": ["яндекс лавка", "продукты", "супермаркеты"],
  
  // Транспорт / Такси / Заправки
  "такси": ["яндекс такси", "такси (суперкешбэк)", "такси", "заправки", "на все"],
  "taxi": ["яндекс такси", "такси (суперкешбэк)", "такси", "заправки"],
  "uber": ["яндекс такси", "такси (суперкешбэк)", "такси"],
  "яндекс го": ["яндекс такси", "такси (суперкешбэк)", "такси"],
  "yandex go": ["яндекс такси", "такси (суперкешбэк)", "такси"],
  "делимобиль": ["делимобиль", "каршеринг", "транспорт"],
  "каршеринг": ["делимобиль", "транспорт"],
  "городской транспорт": ["городской транспорт", "транспорт"],
  "метро": ["городской транспорт", "транспорт", "супермаркеты"],
  "автобус": ["городской транспорт", "транспорт"],
  "трамвай": ["городской транспорт", "транспорт"],
  "троллейбус": ["городской транспорт", "транспорт"],
  "тройка": ["городской транспорт", "транспорт"],
  "мцд": ["городской транспорт", "транспорт"],
  "электричка": ["городской транспорт", "транспорт", "путешествия"],
  "транспорт": ["городской транспорт", "транспорт"],
  "заправка": ["заправки"],
  "азс": ["заправки"],
  "бензин": ["заправки"],
  "топливо": ["заправки", "топливо и азс"],
  "луккойл": ["заправки"],
  "газпромнефть": ["заправки"],
  "роснефть": ["заправки"],
  "дизель": ["заправки"],
  "машина": ["заправки", "такси"],
  "авто": ["заправки", "такси"],
  
  // Одежда / Обувь
  "одежда": ["одежда и обувь", "одежда", "спорттовары", "шопинг в городе"],
  "обувь": ["одежда и обувь", "одежда", "спорттовары", "шопинг в городе"],
  "куртка": ["одежда и обувь", "одежда", "спорттовары", "шопинг в городе"],
  "джинсы": ["одежда и обувь", "одежда", "шопинг в городе"],
  "платье": ["одежда и обувь", "одежда", "шопинг в городе"],
  "кроссовки": ["спорттовары", "одежда и обувь", "одежда", "шопинг в городе"],
  "шопинг": ["шопинг в городе", "одежда и обувь", "одежда"],
  "спортмастер": ["спорттовары"],
  "декатлон": ["спорттовары"],
  "wildberries": ["wildberries", "одежда и обувь", "одежда", "детские товары*", "детские товары"],
  "вайлдберриз": ["wildberries", "одежда и обувь", "одежда", "детские товары*", "детские товары"],
  "вайлдберис": ["wildberries", "одежда и обувь", "одежда", "детские товары*", "детские товары"],
  "вб": ["wildberries", "вайлдберриз", "одежда и обувь", "одежда"],
  "wb": ["wildberries", "вайлдберриз", "одежда и обувь", "одежда"],
  "ozon": ["одежда и обувь", "одежда", "детские товары*", "детские товары"],
  "озон": ["одежда и обувь", "одежда", "детские товары*", "детские товары"],
  "lamoda": ["одежда и обувь", "одежда", "шопинг в городе"],
  "ламода": ["одежда и обувь", "одежда", "шопинг в городе"],
  
  // Аптеки / Здоровье / Красота / Спорт
  "аптека": ["аптеки", "еаптека", "красота"],
  "еаптека": ["еаптека", "аптеки"],
  "лекарства": ["аптеки", "еаптека"],
  "таблетки": ["аптеки", "еаптека"],
  "ригла": ["аптеки"],
  "горздрав": ["аптеки"],
  "подружка": ["подружка", "красота"],
  "красота": ["подружка", "красота"],
  "косметика": ["подружка", "красота"],
  "парфюм": ["подружка", "красота"],
  "салон красоты": ["красота"],
  "парикмахерская": ["красота"],
  "медси": ["медси", "аптеки"],
  "стоматология": ["стоматология", "медси"],
  "стоматолог": ["стоматология", "медси"],
  "зубы": ["стоматология"],
  "дантист": ["стоматология"],
  "врач": ["медси", "стоматология"],
  "клиника": ["медси", "стоматология"],
  "анализы": ["медси"],
  "медицина": ["медси", "стоматология", "аптеки"],
  "здоровье": ["медси", "стоматология", "аптеки", "красота"],
  "фитнес": ["фитнес", "спорттовары", "спортивные товары"],
  "спортзал": ["фитнес"],
  "зал": ["фитнес"],
  "спорт": ["спорттовары", "спортивные товары", "фитнес"],
  "спорттовары": ["спорттовары", "спортивные товары", "фитнес"],
  "подарки": ["подарки и творчество", "флаувау", "развлечения", "цветы", "часы и украшения", "шопинг в городе"],
  "творчество": ["подарки и творчество"],
  
  // Развлечения / Культура / Книги / Цифровые товары / Фото
  "кино": ["развлечения", "билеты на концерты"],
  "театр": ["развлечения", "билеты на концерты"],
  "концерт": ["билеты на концерты", "развлечения"],
  "выставка": ["выставки и музеи", "развлечения", "билеты на концерты"],
  "музей": ["выставки и музеи", "развлечения"],
  "галерея": ["выставки и музеи", "развлечения"],
  "культура": ["выставки и музеи", "развлечения"],
  "аттракционы": ["развлечения"],
  "игры": ["цифровые товары", "развлечения"],
  "steam": ["цифровые товары"],
  "цифровые": ["цифровые товары"],
  "софт": ["цифровые товары"],
  "фото": ["фото, видео"],
  "видео": ["фото, видео"],
  "фотостудия": ["фото, видео"],
  "книги": ["книги"],
  "литрес": ["книги", "цифровые товары", "развлечения"],
  "читай-город": ["книги"],
  "музыка": ["цифровые товары", "развлечения"],
  
  // Путешествия
  "жд": ["путешествия", "ж/д билеты", "жд-билеты", "альфа-тревел", "отели"],
  "поезд": ["путешествия", "ж/д билеты", "жд-билеты", "альфа-тревел"],
  "ржд": ["путешествия", "ж/д билеты", "жд-билеты", "альфа-тревел"],
  "билеты": ["путешествия", "ж/д билеты", "альфа-тревел", "жд-билеты", "билеты на концерты", "развлечения"],
  "самолет": ["путешествия", "альфа-тревел", "отели", "ж/д билеты", "жд-билеты"],
  "авиа": ["путешествия", "альфа-тревел", "отели", "ж/д билеты", "жд-билеты"],
  "тревел": ["путешествия", "альфа-тревел", "ж/д билеты"],
  "путешествия": ["путешествия", "альфа-тревел", "ж/д билеты"],
  "отель": ["путешествия", "альфа-тревел", "отели"],
  "гостиница": ["путешествия", "альфа-тревел", "отели"],
  "хостел": ["путешествия", "альфа-тревел", "отели"],
  
  // Дом и ремонт
  "дом": ["дом и ремонт"],
  "ремонт": ["дом и ремонт"],
  "мебель": ["дом и ремонт"],
  "леруа": ["дом и ремонт"],
  "leroy": ["дом и ремонт"],
  "обои": ["дом и ремонт"],
  "стройка": ["дом и ремонт"],
  
  // Цветы
  "цветы": ["флаувау", "цветы"],
  "букет": ["флаувау", "цветы"],
  "розы": ["флаувау", "цветы"],
  "флаувау": ["флаувау", "цветы"],
  "flowwow": ["флаувау", "цветы"],
  
  // Детские товары
  "детские": ["детские товары", "детские товары*"],
  "детский мир": ["детские товары", "детские товары*"],
  "игрушки": ["детские товары", "детские товары*"],
  "подгузники": ["детские товары", "детские товары*"],
  "памперсы": ["детские товары", "детские товары*"],

  // --- Новые тематические маппинги (для пользовательских категорий) ---
  // Рыбалка
  "спиннинг": ["рыбалка"],
  "спининг": ["рыбалка"],
  "удочка": ["рыбалка"],
  "леска": ["рыбалка"],
  "приманка": ["рыбалка"],
  "крючок": ["рыбалка"],
  "блесна": ["рыбалка"],
  "рыболов": ["рыбалка"],
  "рыба": ["рыбалка"],

  // Зоотовары
  "корм": ["зоотовары", "животные"],
  "кошка": ["зоотовары", "животные"],
  "собака": ["зоотовары", "животные"],
  "ветеринар": ["зоотовары"],
  "зоомагазин": ["зоотовары"],
  "наполнитель": ["зоотовары"],

  // Электроника
  "телефон": ["электроника", "техника", "шопинг в городе"],
  "смартфон": ["электроника", "техника", "шопинг в городе"],
  "ноутбук": ["электроника", "техника", "шопинг в городе"],
  "компьютер": ["электроника", "техника", "шопинг в городе"],
  "пк": ["электроника", "техника", "шопинг в городе"],
  "наушники": ["электроника", "техника", "шопинг в городе"],
  "телевизор": ["электроника", "техника", "шопинг в городе"],
  "dns": ["электроника", "техника"],
  "мвидео": ["электроника", "техника"],
  "эльдорадо": ["электроника", "техника"],

  // Автоуслуги
  "мойка": ["автоуслуги", "авто"],
  "автомойка": ["автоуслуги", "авто"],
  "автосервис": ["автоуслуги", "авто"],
  "шиномонтаж": ["автоуслуги", "авто"],
  "запчасти": ["автоуслуги", "авто"],
  "шины": ["автоуслуги", "авто"],

  // Ювелирные изделия и часы
  "часы": ["часы и украшения", "ювелирные изделия", "украшения"],
  "украшения": ["часы и украшения", "ювелирные изделия", "украшения"],
  "ювелирка": ["часы и украшения", "ювелирные изделия", "украшения"],
  "золото": ["часы и украшения", "ювелирные изделия", "украшения"],
  "серебро": ["часы и украшения", "ювелирные изделия", "украшения"],
  "кольцо": ["часы и украшения", "ювелирные изделия", "украшения"],
  "серьги": ["часы и украшения", "ювелирные изделия", "украшения"],
  "браслет": ["часы и украшения", "ювелирные изделия", "украшения"],
  "sunlight": ["часы и украшения", "ювелирные изделия", "украшения"],
  "sokolov": ["часы и украшения", "ювелирные изделия", "украшения"]
};


// Состояние приложения
let state = {
  cards: [],
  subscriptions: [],
  payments: [],
  cashbackHistory: [], // [{ id, monthKey, label, totalCashback, byBank, byCard, timestamp }]
  deposits: [], // [{ id, bank, name, amount, rate, payoutDay, calcType, history }]
  analyticsPeriod: '3months', // '3months', '6months', 'year', 'all'
  analyticsSubTab: 'overview', // 'overview', 'deposits', 'history'
  selectedChartMonthKey: null, // 'YYYY-MM' при тапе на конкретный столбец графика
  historyShowAll: false, // Показать всю историю или только последние 4 месяца
  expandedHistoryIds: new Set(), // Раскрытые строки accordion в истории кешбэка
  activeTab: "cashback-screen",
  sortMode: "date-asc", // Сортировка подписок: date-asc, date-desc, cost-asc, cost-desc
  userSynonyms: {} // Пользовательские синонимы, связанные вручную
};

let draggedCardId = null;
let cvvVisible = false;
let revealedCardIds = new Set();

// Функция миграции категорий карт на новые значения за декабрь (ВТБ оставляем без изменений)
function migrateCardCategories(cards) {
  if (!Array.isArray(cards)) return false;
  
  const newCategoriesMap = {
    yandex: [
      { name: "Городской транспорт", value: 10 },
      { name: "Супермаркеты", value: 5 },
      { name: "Кафе, бары и рестораны", value: 3 },
      { name: "Яндекс Такси", value: 3 },
      { name: "Все покупки", value: 2 }
    ],
    mts_debit: [
      { name: "Wildberries", value: 7 },
      { name: "Стоматология", value: 7 },
      { name: "Выставки и музеи", value: 5 },
      { name: "Путешествия", value: 5 },
      { name: "Все покупки", value: 1 }
    ],
    mts_credit: [
      { name: "Супермаркеты", value: 5 },
      { name: "Рестораны и доставка еды", value: 3 },
      { name: "Фастфуд", value: 3 },
      { name: "Одежда", value: 3 },
      { name: "Детские товары", value: 3 },
      { name: "Все покупки", value: 1 }
    ],
    tinkoff: [
      { name: "Подарки и творчество", value: 5 },
      { name: "Спорттовары", value: 5 },
      { name: "Цветы", value: 5 },
      { name: "Все покупки", value: 1 }
    ],
    alfa: [
      { name: "Флаувау", value: 30 },
      { name: "Пятёрочка (от 1000 ₽)", value: 4 },
      { name: "Все покупки", value: 1 }
    ]
  };

  let updatedAny = false;
  cards.forEach(card => {
    let key = null;
    if (card.bankClass === "yandex" || card.id === "yandex") key = "yandex";
    else if (card.id === "mts_credit" || (card.bankClass === "mts" && (card.cardType === "Кредитная" || card.name.toLowerCase().includes("кредит") || card.name.toLowerCase().includes("деньги")))) key = "mts_credit";
    else if (card.bankClass === "mts" || card.id === "mts" || card.id === "mts_debit" || card.id?.startsWith("mts_")) key = "mts_debit";
    else if (card.bankClass === "tinkoff" || card.id === "tinkoff") key = "tinkoff";
    else if (card.bankClass === "alfa" || card.id === "alfa") key = "alfa";
    else if (card.bankClass === "vtb" || card.id === "vtb") key = "vtb";

    if (key && newCategoriesMap[key]) {
      const currentCategoriesStr = JSON.stringify(card.categories);
      const newCategoriesStr = JSON.stringify(newCategoriesMap[key]);
      if (currentCategoriesStr !== newCategoriesStr) {
        card.categories = newCategoriesMap[key];
        updatedAny = true;
      }
    }
  });

  return updatedAny;
}

// Инициализация данных
function initApp() {
  const storedCards = localStorage.getItem("cashback_cards");
  const storedSubs = localStorage.getItem("cashback_subs");
  const storedPayments = localStorage.getItem("cashback_payments");
  const storedUserSynonyms = localStorage.getItem("cashback_user_synonyms");
  const storedHistory = localStorage.getItem("cashback_history");
  const storedDeposits = localStorage.getItem("cashback_deposits");

  state.cards = storedCards ? JSON.parse(storedCards) : DEFAULT_CARDS;
  state.subscriptions = storedSubs ? JSON.parse(storedSubs) : DEFAULT_SUBSCRIPTIONS;
  state.payments = storedPayments ? JSON.parse(storedPayments) : DEFAULT_PAYMENTS;
  state.userSynonyms = storedUserSynonyms ? JSON.parse(storedUserSynonyms) : {};
  state.cashbackHistory = storedHistory ? JSON.parse(storedHistory) : [];
  state.deposits = storedDeposits ? JSON.parse(storedDeposits) : [];
  state.sortMode = localStorage.getItem("sub_sort_mode") || "date-asc";

  // Запуск миграции для локально загруженных карт (выполняется только один раз для версии v9 Декабрь)
  if (!localStorage.getItem("cashback_v9_december_categories_updated")) {
    const didMigrate = migrateCardCategories(state.cards);
    if (didMigrate) {
      localStorage.setItem("cashback_cards", JSON.stringify(state.cards));
    }
    // Если облачная синхронизация отключена, сразу помечаем миграцию как выполненную
    if (!localStorage.getItem("sync_key")) {
      localStorage.setItem("cashback_v9_december_categories_updated", "true");
    }
  }

  updateMonthTitle();
  setupNavigation();
  renderCards();
  renderSubscriptions();
  renderPayments();
  renderAnalytics();
  setupEventListeners();
}

// Установка динамического названия месяца в заголовке
function updateMonthTitle() {
  const monthNamesPrepositional = [
    "январе", "феврале", "марте", "апреле", "мае", "июне",
    "июле", "августе", "сентябре", "октябре", "ноябре", "декабре"
  ];
  const currentMonthName = monthNamesPrepositional[new Date().getMonth()];
  const titleEl = document.getElementById("cashback-title");
  if (titleEl) {
    titleEl.textContent = `Кешбэк в ${currentMonthName}`;
  }
  
  // Подсчет общего сэкономленного кэшбэка
  const totalCashback = state.cards.reduce((sum, card) => sum + (Number(card.accumulated) || 0), 0);
  const subtitleEl = document.querySelector("#cashback-screen .subtitle");
  if (subtitleEl) {
    subtitleEl.innerHTML = `Сэкономлено: <strong>${totalCashback.toLocaleString('ru-RU')} ₽</strong>`;
  }
}

// -------------------------------------------------------------
// Рендеринг интерфейса
// -------------------------------------------------------------

// Функция генерации SVG-логотипа платежной системы
function getNetworkLogoSvg(network) {
  if (!network) return '';
  switch (network.toLowerCase()) {
    case 'mir':
      return `
        <svg viewBox="0 0 400 120" class="network-logo logo-mir" width="37" height="11">
          <defs>
            <linearGradient id="mir-gradient" x1="370" x2="290" gradientUnits="userSpaceOnUse">
              <stop stop-color="#1F5CD7"/>
              <stop stop-color="#02AEFF" offset="1"/>
            </linearGradient>
          </defs>
          <path d="m31 13h33c3 0 12-1 16 13 3 9 7 23 13 44h2c6-22 11-37 13-44 4-14 14-13 18-13h31v96h-32v-57h-2l-17 57h-24l-17-57h-3v57h-31m139-96h32v57h3l21-47c4-9 13-10 13-10h30v96h-32v-57h-2l-21 47c-4 9-14 10-14 10h-30m142-29v29h-30v-50h98c-4 12-18 21-34 21" fill="#0f754e"/>
          <path d="m382 53c4-18-8-40-34-40h-68c2 21 20 40 39 40" fill="url(#mir-gradient)"/>
        </svg>
      `;
    case 'visa':
      return `
        <svg viewBox="0 0 100 40" class="network-logo logo-visa" width="32" height="13">
          <text x="10" y="30" font-family="'Outfit', sans-serif" font-weight="900" font-style="italic" font-size="28" fill="currentColor">VISA</text>
        </svg>
      `;
    case 'mastercard':
      return `
        <svg viewBox="0 0 100 40" class="network-logo logo-mastercard" width="28" height="16">
          <circle cx="35" cy="20" r="16" fill="#eb001b" opacity="0.95"/>
          <circle cx="58" cy="20" r="16" fill="#ff5f00" opacity="0.95"/>
        </svg>
      `;
    case 'unionpay':
      return `
        <svg viewBox="0 0 100 40" class="network-logo logo-unionpay" width="32" height="13">
          <rect x="15" y="8" width="70" height="24" rx="4" fill="#00707b"/>
          <text x="50" y="25" font-family="sans-serif" font-weight="bold" font-size="11" fill="#fff" text-anchor="middle">UnionPay</text>
        </svg>
      `;
    default:
      return '';
  }
}

// Отрисовка карточек кэшбэка
function renderCards() {
  const container = document.getElementById("cards-container");
  container.innerHTML = "";

  state.cards.forEach((card, index) => {
    const hasNetworkLogo = card.network && card.network !== 'none';
    const cardEl = document.createElement("div");
    cardEl.className = `bank-card ${card.bankClass} ${hasNetworkLogo ? 'has-network-logo' : ''}`;
    cardEl.setAttribute("draggable", "true");
    cardEl.setAttribute("data-id", card.id);
    
    // Предотвращаем клик при перетаскивании или нажатии на кнопки перемещения/реквизиты
    cardEl.onclick = (e) => {
      if (e.target.closest('.card-move-btn') || e.target.closest('.card-credentials-bar')) return;
      openCardModal(card.id);
    };

    const categoriesHtml = card.categories
      .map(cat => `
        <div class="category-item">
          <span class="category-name">${cat.name}</span>
          <span class="category-percent">${cat.value}%</span>
        </div>
      `).join("");

    // Формируем блок реквизитов, если введен номер карты
    let credentialsBarHtml = "";
    if (card.number) {
      const cleanNum = card.number.replace(/\s+/g, '');
      const lastFour = cleanNum.slice(-4);
      const isRevealed = revealedCardIds.has(card.id);
      
      let displayNumber = "";
      if (isRevealed) {
        let formatted = "";
        for (let i = 0; i < cleanNum.length; i++) {
          if (i > 0 && i % 4 === 0) formatted += " ";
          formatted += cleanNum[i];
        }
        displayNumber = formatted;
      } else {
        displayNumber = cleanNum.length > 4 ? `•••• •••• •••• ${lastFour}` : `•••• ${lastFour}`;
      }

      const displayCvv = isRevealed ? (card.cvv || '•••') : '•••';
      
      const eyeIconSvg = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      const eyeOffIconSvg = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

      credentialsBarHtml = `
        <div class="card-credentials-bar" title="Реквизиты карты (клик для копирования)">
          <div class="card-cred-number" onclick="copyCardNumberDirect('${card.id}', event)" title="Скопировать номер карты">
            <span>${displayNumber}</span>
            <svg class="copy-small-icon" viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </div>
          <div class="card-cred-details">
            <span class="card-cred-expiry" onclick="copyCardExpiryDirect('${card.id}', event)" title="Скопировать срок действия">
              ${card.expiry || 'MM/YY'}
            </span>
            <span class="card-cred-cvv" onclick="copyCardCvvDirect('${card.id}', event)" title="Скопировать CVV-код">
              CVV: ${displayCvv}
            </span>
            <button class="card-cred-toggle" onclick="toggleCardReveal('${card.id}', event)" title="Показать/скрыть реквизиты">
              ${isRevealed ? eyeOffIconSvg : eyeIconSvg}
            </button>
          </div>
        </div>
      `;
    }

    // Логотип платежной системы
    const networkLogoHtml = card.network && card.network !== 'none' 
      ? `<div class="card-network-container">${getNetworkLogoSvg(card.network)}</div>`
      : '';

    cardEl.innerHTML = `
      <div class="card-header-visual">
        <span class="bank-name">${card.bankName}</span>
        <div class="card-actions-row">
          ${card.accumulated ? `<span class="card-cashback-badge">🎁 ${card.accumulated} ₽</span>` : ''}
          <button class="card-move-btn" onclick="moveCardUp('${card.id}', event)" title="Переместить вверх">↑</button>
          <button class="card-move-btn" onclick="moveCardDown('${card.id}', event)" title="Переместить вниз">↓</button>
          <span class="card-label">${card.cardType}</span>
        </div>
      </div>
      ${credentialsBarHtml}
      <div class="categories-list">
        ${categoriesHtml}
      </div>
      ${networkLogoHtml}
    `;
    container.appendChild(cardEl);
  });

  // Навешиваем обработчики Drag & Drop
  setupCardDragAndDrop();

  // Обновление выпадающего списка карт в форме подписок
  updateCardSelectOptions();

  // Если активен поиск, обновляем результаты поиска
  const searchInput = document.getElementById("search-input");
  if (searchInput && searchInput.value.trim()) {
    handleSearch(searchInput.value);
  }
}

// Перемещение карт стрелочками
window.moveCardUp = (cardId, event) => {
  event.stopPropagation();
  const index = state.cards.findIndex(c => c.id === cardId);
  if (index > 0) {
    const temp = state.cards[index];
    state.cards[index] = state.cards[index - 1];
    state.cards[index - 1] = temp;
    saveState("cashback_cards", JSON.stringify(state.cards));
    renderCards();
  }
};

window.moveCardDown = (cardId, event) => {
  event.stopPropagation();
  const index = state.cards.findIndex(c => c.id === cardId);
  if (index !== -1 && index < state.cards.length - 1) {
    const temp = state.cards[index];
    state.cards[index] = state.cards[index + 1];
    state.cards[index + 1] = temp;
    saveState("cashback_cards", JSON.stringify(state.cards));
    renderCards();
  }
};

window.toggleCardReveal = (cardId, event) => {
  event.stopPropagation();
  if (revealedCardIds.has(cardId)) {
    revealedCardIds.delete(cardId);
  } else {
    revealedCardIds.add(cardId);
  }
  
  const searchInput = document.getElementById("search-input");
  if (searchInput && searchInput.value.trim()) {
    handleSearch(searchInput.value);
  } else {
    renderCards();
  }
};

// Сохранение пользовательских связок в LocalStorage
function saveUserSynonyms() {
  saveState("cashback_user_synonyms", JSON.stringify(state.userSynonyms));
}

// Возвращает список всех уникальных категорий, созданных пользователем на картах
function getAllUniqueCategories() {
  const categories = new Set();
  state.cards.forEach(card => {
    card.categories.forEach(cat => {
      // Исключаем базовые "На все", так как они и так выходят по умолчанию
      const nameLower = cat.name.toLowerCase();
      if (nameLower !== "на все" && nameLower !== "все покупки" && nameLower !== "все") {
        categories.add(cat.name);
      }
    });
  });
  return Array.from(categories).sort();
}

// Связывает поисковый запрос с категорией
function linkQueryToCategory(query, category) {
  const cleanQ = query.toLowerCase().trim();
  if (!cleanQ) return;
  
  if (!state.userSynonyms[cleanQ]) {
    state.userSynonyms[cleanQ] = [];
  }
  if (!state.userSynonyms[cleanQ].includes(category)) {
    state.userSynonyms[cleanQ].push(category);
  }
  saveUserSynonyms();
}

// Функция поиска по кешбэку
function handleSearch(query) {
  const cardsContainer = document.getElementById("cards-container");
  const resultsContainer = document.getElementById("search-results-container");
  const clearBtn = document.getElementById("btn-clear-search");
  
  const cleanQuery = query.toLowerCase().trim();
  
  if (!cleanQuery) {
    // Если запрос пустой, показываем сетку карт и скрываем результаты
    if (clearBtn) clearBtn.style.display = "none";
    if (cardsContainer) cardsContainer.style.display = "flex";
    if (resultsContainer) {
      resultsContainer.style.display = "none";
      resultsContainer.innerHTML = "";
    }
    return;
  }
  
  // Показываем кнопку очистки
  if (clearBtn) clearBtn.style.display = "flex";
  
  // Определяем, какие категории нас интересуют
  const targetCategories = new Set();

  // Проверяем, является ли запрос 4-значным MCC-кодом
  const isMccQuery = /^\d{4}$/.test(cleanQuery);
  let mccInfoHtml = "";
  
  if (isMccQuery) {
    const mccInfo = MCC_DIRECTORY[cleanQuery];
    if (mccInfo) {
      // Автоматически добавляем категории этого MCC в список целей поиска
      mccInfo.categories.forEach(cat => targetCategories.add(cat.toLowerCase()));
      
      const displayCategory = mccInfo.categories.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(", ");
      mccInfoHtml = `
        <div class="mcc-info-card">
          <div class="mcc-info-card-badge">Справка по MCC</div>
          <div class="mcc-info-card-title">MCC ${cleanQuery}: ${mccInfo.name}</div>
          <div class="mcc-info-card-desc">${mccInfo.desc}</div>
          <div class="mcc-info-card-category">🏷️ Категории кэшбэка: ${displayCategory}</div>
        </div>
      `;
    }
  }

  // Ищем типичный MCC для магазина
  let storeMccHint = "";
  if (!isMccQuery) {
    for (const [store, mccStr] of Object.entries(STORE_MCCS)) {
      if (cleanQuery.includes(store) || store.includes(cleanQuery)) {
        storeMccHint = ` (обычно MCC: ${mccStr})`;
        break;
      }
    }
  }
  
  // 1. Поиск точных или частичных совпадений в словаре синонимов
  for (const [key, categories] of Object.entries(SYNONYMS_MAP)) {
    if (key.includes(cleanQuery) || cleanQuery.includes(key)) {
      categories.forEach(cat => targetCategories.add(cat.toLowerCase()));
    }
  }

  // 1.5. Поиск точных или частичных совпадений в пользовательском словаре синонимов
  if (state.userSynonyms) {
    for (const [key, categories] of Object.entries(state.userSynonyms)) {
      if (key === cleanQuery || key.includes(cleanQuery) || cleanQuery.includes(key)) {
        categories.forEach(cat => targetCategories.add(cat.toLowerCase()));
      }
    }
  }
  
  // 2. Также добавляем сам запрос в качестве возможной категории
  targetCategories.add(cleanQuery);
  
  // Собираем результаты по всем картам
  const results = [];
  
  state.cards.forEach(card => {
    let bestMatch = null;
    
    // Ищем лучшее совпадение среди повышенных категорий карты
    card.categories.forEach(cat => {
      const catNameLower = cat.name.toLowerCase();
      
      // Проверяем прямое совпадение или совпадение через синонимы
      let isMatch = false;
      
      // Проверка 1: Категория карты содержит наш поисковый запрос (например "Спорт" в "Спорттовары")
      if (catNameLower.includes(cleanQuery)) {
        isMatch = true;
      }
      
      // Проверка 2: Категория карты совпадает с категориями из словаря синонимов
      if (targetCategories.has(catNameLower) || targetCategories.has(catNameLower.replace(/[\*\s]/g, ''))) {
        isMatch = true;
      }
      
      if (isMatch) {
        if (!bestMatch || cat.value > bestMatch.value) {
          bestMatch = {
            categoryName: cat.name,
            value: cat.value
          };
        }
      }
    });
    
    // Если повышенных категорий не найдено, проверяем базовую "На все"
    if (!bestMatch) {
      const baseCat = card.categories.find(cat => 
        cat.name.toLowerCase() === "на все" || 
        cat.name.toLowerCase() === "все покупки" || 
        cat.name.toLowerCase() === "все"
      );
      if (baseCat) {
        bestMatch = {
          categoryName: baseCat.name,
          value: baseCat.value,
          isBase: true
        };
      }
    }
    
    if (bestMatch) {
      results.push({
        card: card,
        categoryName: bestMatch.categoryName,
        value: bestMatch.value,
        isBase: bestMatch.isBase || false
      });
    }
  });
  
  // Сортируем: сначала те, у которых больше процент кэшбэка
  results.sort((a, b) => b.value - a.value);
  
  // Скрываем обычную сетку и показываем результаты
  if (cardsContainer) cardsContainer.style.display = "none";
  if (resultsContainer) {
    resultsContainer.style.display = "flex";
    renderSearchResults(results, query, mccInfoHtml, storeMccHint);
  }
}

// Вспомогательная функция для получения HTML формы связывания
function getLinkFormHtml(query) {
  const uniqueCats = getAllUniqueCategories();
  if (uniqueCats.length === 0) return "";
  
  const optionsHtml = uniqueCats.map(cat => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join("");
  return `
    <div class="search-link-helper" style="margin-top: 20px; padding: 16px; background: rgba(255,255,255,0.02); border: 1px dashed var(--border-color); border-radius: 12px; text-align: left;">
      <p style="font-size: 13px; font-weight: 600; margin-bottom: 10px; color: var(--text-primary);">
        Связать запрос «${escapeHtml(query.trim())}» с категорией:
      </p>
      <div style="display: flex; gap: 8px;">
        <select id="search-link-select" style="padding: 8px 12px; font-size: 13px; border-radius: 8px; flex: 1; background: var(--bg-secondary); border: 1px solid var(--border-color); color: #fff;">
          ${optionsHtml}
        </select>
        <button id="btn-link-search" class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; border-radius: 8px; width: auto; height: auto; display: inline-flex;">Связать</button>
      </div>
    </div>
  `;
}

// Вспомогательная функция для привязки события кнопки "Связать"
function bindLinkButton(query) {
  const btnLink = document.getElementById("btn-link-search");
  if (btnLink) {
    btnLink.onclick = () => {
      const select = document.getElementById("search-link-select");
      if (select) {
        const selectedCat = select.value;
        linkQueryToCategory(query, selectedCat);
        // Сразу запускаем поиск заново, чтобы отобразить результат!
        handleSearch(query);
        showCopyNotification(`Запрос связан с категорией "${selectedCat}"`);
      }
    };
  }
}

// Отрисовка результатов поиска
function renderSearchResults(results, query, mccInfoHtml = "", storeMccHint = "") {
  const container = document.getElementById("search-results-container");
  container.innerHTML = "";

  // Если есть карточка информации по MCC, выводим её в самом верху!
  if (mccInfoHtml) {
    const mccDiv = document.createElement("div");
    mccDiv.innerHTML = mccInfoHtml;
    container.appendChild(mccDiv);
  }

  const hasElevatedMatch = results.some(item => !item.isBase);

  if (results.length === 0) {
    const linkUiHtml = getLinkFormHtml(query);
    container.innerHTML = `
      <div class="no-results-card">
        <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" stroke-width="1.5" fill="none" style="margin-bottom: 12px; opacity: 0.5;">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          <line x1="8" y1="11" x2="14" y2="11"></line>
        </svg>
        <p>Ничего не найдено по запросу <strong>"${escapeHtml(query.trim())}"</strong></p>
        <p style="font-size: 12px; margin-top: 8px; opacity: 0.7; max-width: 280px; margin-left: auto; margin-right: auto;">
          Вы можете привязать это слово к любой из ваших категорий кэшбэка, чтобы поиск находил её в будущем.
        </p>
        ${linkUiHtml}
      </div>
    `;

    bindLinkButton(query);
    return;
  }

  // Заголовок хит-парада
  const titleEl = document.createElement("div");
  titleEl.className = "search-results-title";
  titleEl.textContent = `Лучший кэшбэк по запросу: "${query.trim()}"${storeMccHint}`;
  container.appendChild(titleEl);

  results.forEach((item, index) => {
    const isBest = index === 0 && item.value > 0;
    const card = item.card;
    const resultItem = document.createElement("div");
    resultItem.className = `search-result-item ${isBest ? 'best-choice' : ''}`;
    
    // Предотвращаем клик, если нажали на реквизиты или копирование
    resultItem.onclick = (e) => {
      if (e.target.closest('.search-result-credentials') || e.target.closest('.btn-copy-visual') || e.target.closest('.card-cred-toggle')) return;
      openCardModal(card.id);
    };

    // Блок реквизитов, если они есть
    let credentialsHtml = "";
    if (card.number) {
      const cleanNum = card.number.replace(/\s+/g, '');
      const lastFour = cleanNum.slice(-4);
      const isRevealed = revealedCardIds.has(card.id);
      
      let displayNumber = "";
      if (isRevealed) {
        let formatted = "";
        for (let i = 0; i < cleanNum.length; i++) {
          if (i > 0 && i % 4 === 0) formatted += " ";
          formatted += cleanNum[i];
        }
        displayNumber = formatted;
      } else {
        displayNumber = cleanNum.length > 4 ? `•••• •••• •••• ${lastFour}` : `•••• ${lastFour}`;
      }

      const displayCvv = isRevealed ? (card.cvv || '•••') : '•••';
      const eyeIconSvg = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
      const eyeOffIconSvg = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

      credentialsHtml = `
        <div class="search-result-credentials" title="Реквизиты карты">
          <div class="search-result-number" onclick="copyCardNumberDirect('${card.id}', event)" title="Скопировать номер">
            <span>${displayNumber}</span>
            <svg class="copy-small-icon" viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </div>
          <div class="search-result-details">
            <span class="search-result-expiry" onclick="copyCardExpiryDirect('${card.id}', event)" title="Скопировать срок">
              ${card.expiry || 'MM/YY'}
            </span>
            <span class="search-result-cvv" onclick="copyCardCvvDirect('${card.id}', event)" title="Скопировать CVV">
              CVV: ${displayCvv}
            </span>
            <button class="card-cred-toggle" onclick="toggleCardReveal('${card.id}', event)" title="Показать/скрыть реквизиты" style="background:none; border:none; color:inherit; cursor:pointer; display:flex; align-items:center; padding:0 2px;">
              ${isRevealed ? eyeOffIconSvg : eyeIconSvg}
            </button>
          </div>
        </div>
      `;
    }

    resultItem.innerHTML = `
      <div class="search-result-main">
        <div class="search-result-left">
          <div class="bank-badge-dot ${card.bankClass}"></div>
          <div class="search-result-info">
            <span class="search-result-card-name">${card.name} (${card.bankName})</span>
            <span class="search-result-category">в категории "${item.categoryName}"</span>
          </div>
        </div>
        <div class="search-result-right">
          <span class="search-result-percent">${item.value}%</span>
        </div>
      </div>
      ${credentialsHtml}
    `;
    container.appendChild(resultItem);
  });

  // Если нет повышенных категорий, а только базовые (1%), то выводим форму связывания внизу списка!
  if (!hasElevatedMatch) {
    const linkDiv = document.createElement("div");
    linkDiv.innerHTML = getLinkFormHtml(query);
    container.appendChild(linkDiv);
    bindLinkButton(query);
  }
}

// Вспомогательная функция для экранирования HTML
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Генерация справочника MCC кодов
function renderMccGuide() {
  const container = document.getElementById("mcc-guide-container");
  if (!container) return;
  container.innerHTML = "";
  
  const groups = {
    "🛒 Супермаркеты и продукты": ["5411", "5499"],
    "🍔 Общепит (кафе, фастфуд, бары)": ["5812", "5813", "5814"],
    "🚕 Транспорт и такси": ["4121", "4111"],
    "⛽ Авто и АЗС": ["5541", "5542"],
    "💊 Здоровье и аптеки": ["5912"],
    "💄 Красота и уход": ["5977", "7230"],
    "👕 Одежда и обувь": ["5691", "5621", "5651", "5661"],
    "⚽ Спорт и фитнес": ["5941"],
    "✈️ Путешествия и отели": ["4112", "4511", "7011"],
    "🏠 Дом, мебель и ремонт": ["5200", "5712"],
    "🎨 Развлечения, цветы, хобби, книги": ["7996", "7832", "5992", "5945", "5942", "5995"]
  };
  
  for (const [groupTitle, codes] of Object.entries(groups)) {
    const groupEl = document.createElement("div");
    groupEl.className = "mcc-guide-group";
    
    const titleEl = document.createElement("div");
    titleEl.className = "mcc-guide-group-title";
    titleEl.textContent = groupTitle;
    groupEl.appendChild(titleEl);
    
    const itemsEl = document.createElement("div");
    itemsEl.className = "mcc-guide-items";
    
    codes.forEach(code => {
      const info = MCC_DIRECTORY[code];
      if (!info) return;
      
      const itemEl = document.createElement("div");
      itemEl.className = "mcc-guide-item";
      itemEl.style.cursor = "pointer";
      itemEl.title = "Кликните, чтобы вставить в поиск";
      
      const displayCategory = info.categories.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(", ");
      
      itemEl.innerHTML = `
        <div class="mcc-guide-item-code">${code}</div>
        <div class="mcc-guide-item-info">
          <span class="mcc-guide-item-name">${info.name}</span>
          <span class="mcc-guide-item-desc">${info.desc}</span>
        </div>
        <span class="mcc-guide-item-category">${displayCategory}</span>
      `;
      
      itemEl.onclick = () => {
        const searchInput = document.getElementById("search-input");
        if (searchInput) {
          searchInput.value = code;
          handleSearch(code);
          closeModal("mcc-modal");
        }
      };
      
      itemsEl.appendChild(itemEl);
    });
    
    groupEl.appendChild(itemsEl);
    container.appendChild(groupEl);
  }
}

// Настройка Drag & Drop для десктопа
function setupCardDragAndDrop() {
  const cards = document.querySelectorAll(".bank-card");
  
  cards.forEach(card => {
    card.addEventListener("dragstart", (e) => {
      draggedCardId = card.getAttribute("data-id");
      card.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
    });

    card.addEventListener("dragover", (e) => {
      e.preventDefault();
      card.classList.add("dragging-over");
    });

    card.addEventListener("dragleave", () => {
      card.classList.remove("dragging-over");
    });

    card.addEventListener("drop", (e) => {
      e.preventDefault();
      card.classList.remove("dragging-over");
      const targetId = card.getAttribute("data-id");
      
      if (draggedCardId && draggedCardId !== targetId) {
        const indexDrag = state.cards.findIndex(c => c.id === draggedCardId);
        const indexTarget = state.cards.findIndex(c => c.id === targetId);
        
        if (indexDrag !== -1 && indexTarget !== -1) {
          // Меняем местами в массиве
          const temp = state.cards[indexDrag];
          state.cards[indexDrag] = state.cards[indexTarget];
          state.cards[indexTarget] = temp;
          
          saveState("cashback_cards", JSON.stringify(state.cards));
          renderCards();
        }
      }
    });

    card.addEventListener("dragend", () => {
      card.classList.remove("dragging");
      cards.forEach(c => c.classList.remove("dragging-over"));
    });
  });
}

// Генерация градиента на основе имени подписки для уникальной fallback иконки
function getGradientByName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue1 = Math.abs(hash) % 360;
  const hue2 = (hue1 + 40) % 360;
  return `linear-gradient(135deg, hsl(${hue1}, 70%, 55%) 0%, hsl(${hue2}, 75%, 45%) 100%)`;
}

// Автоматическое определение бренда и категории по имени подписки
function getSubscriptionBrand(name) {
  const lowerName = name.toLowerCase();
  
  let category = "Другое";
  let logoHtml = "";

  if (lowerName.includes("янндекс") || lowerName.includes("яндекс") || lowerName.includes("yandex")) {
    category = "Экосистема";
    logoHtml = `<div style="background: #E60000; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 22px;">Я</div>`;
  } else if (lowerName.includes("spotify")) {
    category = "Музыка";
    logoHtml = `<div style="background: #1DB954; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">S</div>`;
  } else if (lowerName.includes("netflix")) {
    category = "Видео";
    logoHtml = `<div style="background: #000; color: #E50914; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 22px;">N</div>`;
  } else if (lowerName.includes("youtube") || lowerName.includes("ютуб")) {
    category = "Видео";
    logoHtml = `<div style="background: #FF0000; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div>`;
  } else if (lowerName.includes("telegram") || lowerName.includes("телеграм")) {
    category = "Общение";
    logoHtml = `<div style="background: #229ED9; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4Z"/></svg></div>`;
  } else if (lowerName.includes("apple") || lowerName.includes("icloud") || lowerName.includes("айклауд")) {
    category = "Экосистема";
    logoHtml = `<div style="background: #1a1a1a; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94.1.08.2.12.3.12.92 0 2.01-.59 2.51-1.45z"/></svg></div>`;
  } else if (lowerName.includes("chatgpt") || lowerName.includes("openai") || lowerName.includes("gpt") || lowerName.includes("клауд") || lowerName.includes("claude")) {
    category = "ИИ / Софт";
    logoHtml = `<div style="background: #10a37f; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">G</div>`;
  } else if (lowerName.includes("кинопоиск")) {
    category = "Видео";
    logoHtml = `<div style="background: #FF6600; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">К</div>`;
  } else if (lowerName.includes("мтс") || lowerName.includes("mts")) {
    category = "Связь";
    logoHtml = `<div style="background: #ff001c; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 13px;">МТС</div>`;
  } else if (lowerName.includes("тинькофф") || lowerName.includes("tinkoff") || lowerName.includes("т-банк") || lowerName.includes("t-bank")) {
    category = "Финансы";
    logoHtml = `<div style="background: #ffdd2d; color: #000; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 22px;">Т</div>`;
  } else if (lowerName.includes("сбер") || lowerName.includes("sber")) {
    category = "Финансы";
    logoHtml = `<div style="background: #07a844; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">С</div>`;
  } else if (lowerName.includes("иви") || lowerName.includes("ivi")) {
    category = "Видео";
    logoHtml = `<div style="background: #EC184E; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">И</div>`;
  } else if (lowerName.includes("adobe") || lowerName.includes("photoshop") || lowerName.includes("адоб")) {
    category = "Софт";
    logoHtml = `<div style="background: #FA0F00; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">A</div>`;
  } else if (lowerName.includes("gym") || lowerName.includes("фитнес") || lowerName.includes("спорт") || lowerName.includes("ddx") || lowerName.includes("зал")) {
    category = "Спорт";
    logoHtml = `<div style="background: #111; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6.5 6.5h11M6.5 17.5h11M3 10v4M21 10v4M6.5 6.5v11M17.5 6.5v11"/></svg></div>`;
  } else {
    const gradient = getGradientByName(name);
    const letter = name.charAt(0).toUpperCase() || "?";
    
    if (lowerName.includes("книга") || lowerName.includes("book") || lowerName.includes("строки") || lowerName.includes("литрес")) {
      category = "Книги";
    } else if (lowerName.includes("домен") || lowerName.includes("хостинг") || lowerName.includes("server") || lowerName.includes("vds") || lowerName.includes("vpn") || lowerName.includes("впн")) {
      category = "IT / Хостинг";
    } else if (lowerName.includes("музыка") || lowerName.includes("music")) {
      category = "Музыка";
    } else if (lowerName.includes("кино") || lowerName.includes("сериал") || lowerName.includes("tv")) {
      category = "Видео";
    } else if (lowerName.includes("игр") || lowerName.includes("game") || lowerName.includes("playstation") || lowerName.includes("xbox") || lowerName.includes("steam")) {
      category = "Игры";
    } else if (lowerName.includes("обуч") || lowerName.includes("курс") || lowerName.includes("school") || lowerName.includes("edu") || lowerName.includes("урок")) {
      category = "Образование";
    } else if (lowerName.includes("облак") || lowerName.includes("cloud") || lowerName.includes("drive") || lowerName.includes("диск")) {
      category = "Облако";
    }

    logoHtml = `<div style="background: ${gradient}; color: #fff; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-weight: 800; font-size: 20px;">${letter}</div>`;
  }

  return { category, logoHtml };
}

// Отрисовка списка подписок
function renderSubscriptions() {
  const container = document.getElementById("subs-container");
  container.innerHTML = "";

  // Сортировка подписок
  const sortedSubs = [...state.subscriptions].sort((a, b) => {
    if (state.sortMode === "date-asc") {
      return new Date(a.date) - new Date(b.date);
    } else if (state.sortMode === "date-desc") {
      return new Date(b.date) - new Date(a.date);
    } else if (state.sortMode === "cost-desc") {
      return Number(b.cost) - Number(a.cost);
    } else if (state.sortMode === "cost-asc") {
      return Number(a.cost) - Number(b.cost);
    }
    return 0;
  });

  // Расчет суммарных расходов за месяц и год (только для активных подписок)
  let totalMonthly = 0;
  let totalYearly = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  sortedSubs.forEach(sub => {
    const isActive = sub.active !== false;

    if (isActive) {
      if (sub.period === "monthly") {
        totalMonthly += Number(sub.cost);
        totalYearly += Number(sub.cost) * 12;
      } else if (sub.period === "yearly") {
        totalMonthly += Math.round(Number(sub.cost) / 12);
        totalYearly += Number(sub.cost);
      }
    }

    // Определение критичности даты и дней до списания (в локальном часовом поясе)
    const [year, month, day] = sub.date.split('-').map(Number);
    const subDate = new Date(year, month - 1, day);
    const diffTime = subDate - today;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    
    // Подписка считается предупреждающей (warning), только если она активна и до списания <= 3 дней (или просрочена)
    const isUpcoming = isActive && (diffDays <= 3);

    // Поиск привязанной карты для пилла
    const linkedCard = state.cards.find(c => c.id === sub.cardId) || { name: "Не указана", bankClass: "default" };

    const cardEl = document.createElement("div");
    cardEl.className = `sub-card ${!isActive ? "paused" : (isUpcoming ? "warning" : "")}`;
    cardEl.onclick = () => openSubModal(sub.id);

    // Локализация даты платежа
    const dateOptions = { day: 'numeric', month: 'short' };
    const formattedDate = subDate.toLocaleDateString('ru-RU', dateOptions);

    // Расчет текста и класса для индикатора дней
    let daysLeftText = "";
    let daysLeftClass = "";

    if (!isActive) {
      daysLeftText = "На паузе";
      daysLeftClass = "days-paused";
    } else {
      if (diffDays < 0) {
        const absDays = Math.abs(diffDays);
        daysLeftText = absDays === 1 ? "Вчера" : `Просрочено на ${absDays} дн.`;
        daysLeftClass = "days-overdue";
      } else if (diffDays === 0) {
        daysLeftText = "Сегодня";
        daysLeftClass = "days-today";
      } else if (diffDays === 1) {
        daysLeftText = "Завтра";
        daysLeftClass = "days-tomorrow";
      } else if (diffDays <= 7) {
        daysLeftText = `Через ${diffDays} дн.`;
        daysLeftClass = "days-soon";
      } else {
        daysLeftText = `Через ${diffDays} дн.`;
        daysLeftClass = "days-future";
      }
    }

    // Получение автоопределенного бренда и категории
    const brand = getSubscriptionBrand(sub.name);

    cardEl.innerHTML = `
      <div class="sub-brand-logo">
        ${brand.logoHtml}
      </div>
      <div class="sub-left">
        <span class="sub-title">${sub.name}</span>
        <div class="sub-info">
          <span class="date-pill">${formattedDate}</span>
          <span class="days-pill ${daysLeftClass}">${daysLeftText}</span>
          <span class="card-pill ${linkedCard.bankClass}-pill">${linkedCard.name}</span>
        </div>
      </div>
      <div class="sub-right">
        <span class="sub-price">${sub.cost} ₽</span>
        <span class="sub-period-text">${sub.period === "monthly" ? "в месяц" : "в год"}</span>
      </div>
      ${isActive && diffDays <= 3 ? `
        <button class="btn-sub-check" title="Отметить как оплаченную (перенести дату)" onclick="event.stopPropagation(); confirmSubscriptionPayment('${sub.id}');">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      ` : ''}
    `;
    container.appendChild(cardEl);
  });

  // Обновление сводки
  document.getElementById("total-spend").textContent = `${totalMonthly.toLocaleString('ru-RU')} ₽`;
  document.getElementById("total-spend-yearly").textContent = `~${totalYearly.toLocaleString('ru-RU')} ₽ в год`;
  document.getElementById("sub-count").textContent = getSubscriptionCountWord(state.subscriptions.length);

  // Обновляем бейдж на нижней навигации
  updateNavBadges();
}

// Склонение слова "подписка"
function getSubscriptionCountWord(count) {
  if (count % 10 === 1 && count % 100 !== 11) return `${count} подписка`;
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return `${count} подписки`;
  return `${count} подписок`;
}

// Отрисовка списка важных платежей
function renderPayments() {
  const container = document.getElementById("payments-container");
  if (!container) return;
  container.innerHTML = "";

  // Сортировка по дате (ближайшие в начале)
  const sortedPayments = [...state.payments].sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let upcomingCount = 0;
  let overdueCount = 0;

  sortedPayments.forEach(pay => {
    const payDate = new Date(pay.date);
    payDate.setHours(0, 0, 0, 0);

    const diffTime = payDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const isOverdue = diffDays < 0;
    const isNear = diffDays >= 0 && diffDays <= 7;

    if (isOverdue) overdueCount++;
    if (isNear) upcomingCount++;

    // Локализация даты
    const dateOptions = { day: 'numeric', month: 'short' };
    const formattedDate = payDate.toLocaleDateString('ru-RU', dateOptions);

    let statusText = "";
    if (isOverdue) {
      const absDays = Math.abs(diffDays);
      statusText = absDays === 1 ? "Вчера" : `Просрочено на ${absDays} дн.`;
    } else if (diffDays === 0) {
      statusText = "Сегодня";
    } else if (diffDays === 1) {
      statusText = "Завтра";
    } else if (diffDays <= 7) {
      statusText = `Через ${diffDays} дн.`;
    } else {
      statusText = `Через ${diffDays} дн.`;
    }

    const cardEl = document.createElement("div");
    cardEl.className = `payment-card type-${pay.type} ${isOverdue ? "overdue" : ""}`;
    cardEl.onclick = () => openPaymentModal(pay.id);

    // Подбор иконки на основе типа
    let iconSvg = "";
    if (pay.type === "credit") {
      // Иконка кредитной карты
      iconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none"><rect x="2" y="5" width="20" height="14" rx="2" ry="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>`;
    } else if (pay.type === "debt") {
      // Иконка долга (пользователь со стрелкой/часами)
      iconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>`;
    } else if (pay.type === "savings") {
      // Иконка вклада (сейф или график)
      iconSvg = `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`;
    }

    cardEl.innerHTML = `
      <div class="payment-card-content">
        <div class="payment-icon-wrapper">
          ${iconSvg}
        </div>
        <div class="payment-details">
          <span class="payment-title">${pay.name}</span>
          <div class="payment-meta">
            <span class="payment-date-pill">${formattedDate}</span>
            ${pay.note ? `<span class="payment-note-pill">${pay.note}</span>` : ""}
          </div>
        </div>
      </div>
      <div class="payment-right">
        <span class="payment-price">${pay.amount.toLocaleString('ru-RU')} ₽</span>
        <span class="payment-status-text">${statusText}</span>
      </div>
    `;

    container.appendChild(cardEl);
  });

  // Обновление сводки на экране
  const summaryValEl = document.getElementById("payments-summary-value");
  const summarySubEl = document.getElementById("payments-summary-sub");
  
  if (summaryValEl && summarySubEl) {
    if (overdueCount > 0) {
      summaryValEl.textContent = overdueCount;
      summaryValEl.style.color = "#ff4a4a";
      summarySubEl.textContent = `Внимание! Требуется действие для ${overdueCount} просроченных событий`;
      summarySubEl.style.color = "#ff4a4a";
    } else if (upcomingCount > 0) {
      summaryValEl.textContent = upcomingCount;
      summaryValEl.style.color = ""; // Сброс цвета
      summarySubEl.textContent = `Важных событий в ближайшие 7 дней: ${upcomingCount}`;
      summarySubEl.style.color = "";
    } else {
      summaryValEl.textContent = "0";
      summaryValEl.style.color = "";
      summarySubEl.textContent = "Нет важных событий в ближайшие 7 дней";
      summarySubEl.style.color = "";
    }
  }

  // Обновляем бейдж на нижней навигации
  updateNavBadges();
}

// Заполнение выпадающего списка карт
function updateCardSelectOptions() {
  const select = document.getElementById("sub-card");
  select.innerHTML = "";
  state.cards.forEach(card => {
    const opt = document.createElement("option");
    opt.value = card.id;
    opt.textContent = card.name;
    select.appendChild(opt);
  });
}

// -------------------------------------------------------------
// Взаимодействие и навигация
// -------------------------------------------------------------
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const screens = document.querySelectorAll(".screen");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const targetScreenId = item.getAttribute("data-screen");
      
      // Переключаем активный таб на кнопках
      navItems.forEach(btn => btn.classList.remove("active"));
      item.classList.add("active");

      // Переключаем экраны
      screens.forEach(screen => {
        if (screen.id === targetScreenId) {
          screen.classList.add("active");
        } else {
          screen.classList.remove("active");
        }
      });
      
      state.activeTab = targetScreenId;

      if (targetScreenId === "analytics-screen") {
        renderAnalytics();
        requestAnimationFrame(() => scrollAnalyticsChartToEnd());
      }
    });
  });
}

// -------------------------------------------------------------
// Работа с модальными окнами
// -------------------------------------------------------------

// Открытие модалки карты
let currentCardEditingId = null;

function openCardModal(cardId = null) {
  currentCardEditingId = cardId;
  cvvVisible = false;
  
  const deleteBtn = document.getElementById("btn-delete-card");
  const listContainer = document.getElementById("modal-categories-list");
  listContainer.innerHTML = "";
  
  if (cardId) {
    // Редактирование
    const card = state.cards.find(c => c.id === cardId);
    if (!card) return;

    document.getElementById("modal-card-title").textContent = "Изменить карту";
    document.getElementById("edit-card-bank").value = card.bankName || "";
    document.getElementById("edit-card-name").value = card.name || "";
    document.getElementById("edit-card-type").value = card.cardType || "";
    document.getElementById("edit-card-number").value = card.number || "";
    document.getElementById("edit-card-expiry").value = card.expiry || "";
    document.getElementById("edit-card-cvv").value = card.cvv || "";
    document.getElementById("edit-card-accumulated").value = card.accumulated || "";
    document.getElementById("edit-card-theme").value = card.bankClass || "mts";
    document.getElementById("edit-card-network").value = card.network || "none";

    card.categories.forEach(cat => {
      addCategoryRow(cat.name, cat.value);
    });

    deleteBtn.style.display = "block";
  } else {
    // Добавление новой
    document.getElementById("modal-card-title").textContent = "Новая карта";
    document.getElementById("edit-card-bank").value = "";
    document.getElementById("edit-card-name").value = "";
    document.getElementById("edit-card-type").value = "";
    document.getElementById("edit-card-number").value = "";
    document.getElementById("edit-card-expiry").value = "";
    document.getElementById("edit-card-cvv").value = "";
    document.getElementById("edit-card-accumulated").value = "";
    document.getElementById("edit-card-theme").value = "mts";
    document.getElementById("edit-card-network").value = "none";

    addCategoryRow("", 0); // Добавим одну пустую категорию по умолчанию

    deleteBtn.style.display = "none";
  }

  // Обновить визуальный превью
  syncCardPreview();
  openModal("card-modal");
}

function syncCardPreview() {
  const bankName = document.getElementById("edit-card-bank").value.trim() || "БАНК";
  const cardType = document.getElementById("edit-card-type").value.trim() || "Тип карты";
  const theme = document.getElementById("edit-card-theme").value;
  const network = document.getElementById("edit-card-network").value;
  
  // Форматирование номера карты
  let numVal = document.getElementById("edit-card-number").value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  let formattedNum = "";
  for (let i = 0; i < numVal.length; i++) {
    if (i > 0 && i % 4 === 0) formattedNum += " ";
    formattedNum += numVal[i];
  }
  document.getElementById("edit-card-number").value = formattedNum;

  // Форматирование срока действия
  let expVal = document.getElementById("edit-card-expiry").value.replace(/\//g, '').replace(/[^0-9]/gi, '');
  if (expVal.length > 2) {
    document.getElementById("edit-card-expiry").value = expVal.substring(0, 2) + '/' + expVal.substring(2, 4);
  } else {
    document.getElementById("edit-card-expiry").value = expVal;
  }

  // Форматирование CVV
  let cvvVal = document.getElementById("edit-card-cvv").value.replace(/[^0-9]/gi, '').substring(0, 3);
  document.getElementById("edit-card-cvv").value = cvvVal;

  // Вывод на превью карты
  document.getElementById("modal-card-bank-name").textContent = bankName.toUpperCase();
  document.getElementById("modal-card-type-name").textContent = cardType;
  
  let maskNum = "•••• •••• •••• ••••";
  if (formattedNum) {
    maskNum = formattedNum;
  }
  document.getElementById("modal-card-number-display").textContent = maskNum;
  document.getElementById("modal-card-expiry-display").textContent = document.getElementById("edit-card-expiry").value || "MM/YY";
  document.getElementById("modal-card-cvv-display").textContent = cvvVisible ? (cvvVal || "•••") : "•••";

  const visualCard = document.getElementById("modal-card-visual");
  visualCard.className = `bank-card-visual ${theme}`;

  // Обновление логотипа в превью модалки
  let networkLogoContainer = document.getElementById("modal-card-network-logo");
  if (!networkLogoContainer) {
    const bottomContainer = document.querySelector("#modal-card-visual .card-visual-bottom");
    if (bottomContainer) {
      networkLogoContainer = document.createElement("div");
      networkLogoContainer.className = "card-visual-network";
      networkLogoContainer.id = "modal-card-network-logo";
      bottomContainer.appendChild(networkLogoContainer);
    }
  }
  if (networkLogoContainer) {
    networkLogoContainer.innerHTML = getNetworkLogoSvg(network);
  }
}

function addCategoryRow(name = "", value = 0) {
  const listContainer = document.getElementById("modal-categories-list");
  const row = document.createElement("div");
  row.className = "category-edit-row";
  row.innerHTML = `
    <input type="text" class="input-cat-name" value="${name}" placeholder="Название категории" required>
    <input type="number" class="input-cat-value" value="${value}" placeholder="%" required min="0" max="100">
    <span class="percent-symbol">%</span>
    <button class="btn-delete-row" onclick="this.parentElement.remove()">&times;</button>
  `;
  listContainer.appendChild(row);
}

// Сохранение изменений в карте
function saveCardEdits() {
  const bankNameInput = document.getElementById("edit-card-bank").value.trim();
  const cardNameInput = document.getElementById("edit-card-name").value.trim();
  const cardTypeInput = document.getElementById("edit-card-type").value.trim();
  const themeInput = document.getElementById("edit-card-theme").value;
  const networkInput = document.getElementById("edit-card-network").value;
  const numberInput = document.getElementById("edit-card-number").value.trim();
  const expiryInput = document.getElementById("edit-card-expiry").value.trim();
  const cvvInput = document.getElementById("edit-card-cvv").value.trim();
  const accumulatedInput = parseInt(document.getElementById("edit-card-accumulated").value, 10) || 0;

  if (!bankNameInput || !cardNameInput || !cardTypeInput) {
    alert("Пожалуйста, заполните название банка, карты и ее тип.");
    return;
  }

  const rows = document.querySelectorAll("#modal-categories-list .category-edit-row");
  const newCategories = [];
  
  let isValid = true;
  rows.forEach(row => {
    const name = row.querySelector(".input-cat-name").value.trim();
    const value = row.querySelector(".input-cat-value").value;
    
    if (name && value !== "") {
      newCategories.push({
        name: name,
        value: parseInt(value, 10)
      });
    } else if (name || value !== "") {
      isValid = false;
    }
  });

  if (!isValid) {
    alert("Пожалуйста, заполните и название категории, и процент кэшбэка.");
    return;
  }

  if (currentCardEditingId) {
    // Редактирование существующей
    const card = state.cards.find(c => c.id === currentCardEditingId);
    if (card) {
      card.name = cardNameInput;
      card.bankName = bankNameInput.toUpperCase();
      card.cardType = cardTypeInput;
      card.bankClass = themeInput;
      card.network = networkInput;
      card.number = numberInput;
      card.expiry = expiryInput;
      card.cvv = cvvInput;
      card.accumulated = accumulatedInput;
      card.categories = newCategories;
    }
  } else {
    // Добавление новой карты
    const newId = "card_" + Date.now();
    state.cards.push({
      id: newId,
      name: cardNameInput,
      bankName: bankNameInput.toUpperCase(),
      cardType: cardTypeInput,
      bankClass: themeInput,
      network: networkInput,
      number: numberInput,
      expiry: expiryInput,
      cvv: cvvInput,
      accumulated: accumulatedInput,
      categories: newCategories
    });
  }

  saveState("cashback_cards", JSON.stringify(state.cards));
  
  updateMonthTitle(); // Обновить общую сумму в шапке
  renderCards();
  renderSubscriptions(); // Обновить подписки на случай пересчета
  closeModal("card-modal");
}

// Удаление карты
function deleteCard() {
  if (!currentCardEditingId) return;

  if (confirm("Вы действительно хотите удалить эту карту? Это отвяжет её от привязанных подписок.")) {
    // Удаляем карту
    state.cards = state.cards.filter(c => c.id !== currentCardEditingId);
    saveState("cashback_cards", JSON.stringify(state.cards));

    // Обновляем подписки, которые ссылались на эту карту
    state.subscriptions.forEach(sub => {
      if (sub.cardId === currentCardEditingId) {
        sub.cardId = ""; // Сбрасываем привязанную карту
      }
    });
    saveState("cashback_subs", JSON.stringify(state.subscriptions));

    renderCards();
    renderSubscriptions();
    closeModal("card-modal");
  }
}

// Копирование реквизитов напрямую с главного экрана
window.copyCardNumberDirect = (cardId, event) => {
  event.stopPropagation();
  const card = state.cards.find(c => c.id === cardId);
  if (card && card.number) {
    const cleanNum = card.number.replace(/\s+/g, '');
    navigator.clipboard.writeText(cleanNum);
    showCopyNotification("Номер карты скопирован");
  }
};

window.copyCardExpiryDirect = (cardId, event) => {
  event.stopPropagation();
  const card = state.cards.find(c => c.id === cardId);
  if (card && card.expiry) {
    navigator.clipboard.writeText(card.expiry);
    showCopyNotification("Срок действия скопирован");
  }
};

window.copyCardCvvDirect = (cardId, event) => {
  event.stopPropagation();
  const card = state.cards.find(c => c.id === cardId);
  if (card && card.cvv) {
    navigator.clipboard.writeText(card.cvv);
    showCopyNotification("CVV-код скопирован");
  }
};

// Копирование и отображение CVV
function setupCopyActions() {
  document.getElementById("btn-copy-number").onclick = () => {
    const num = document.getElementById("edit-card-number").value.replace(/\s+/g, '');
    if (num) {
      navigator.clipboard.writeText(num);
      showCopyNotification("Номер карты скопирован");
    }
  };

  document.getElementById("btn-copy-expiry").onclick = () => {
    const exp = document.getElementById("edit-card-expiry").value;
    if (exp) {
      navigator.clipboard.writeText(exp);
      showCopyNotification("Срок действия скопирован");
    }
  };

  document.getElementById("btn-copy-cvv").onclick = () => {
    const cvv = document.getElementById("edit-card-cvv").value;
    if (cvv) {
      navigator.clipboard.writeText(cvv);
      showCopyNotification("CVV-код скопирован");
    }
  };

  document.getElementById("btn-toggle-cvv").onclick = () => {
    cvvVisible = !cvvVisible;
    const cvvInputVal = document.getElementById("edit-card-cvv").value || "";
    document.getElementById("modal-card-cvv-display").textContent = cvvVisible ? (cvvInputVal || "•••") : "•••";
    
    const btn = document.getElementById("btn-toggle-cvv");
    if (cvvVisible) {
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
    } else {
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    }
  };
}

function showCopyNotification(message) {
  const existing = document.querySelector(".toast-notification");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.style.position = "fixed";
  toast.style.bottom = "100px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.background = "rgba(99, 102, 241, 0.9)";
  toast.style.color = "#fff";
  toast.style.padding = "10px 20px";
  toast.style.borderRadius = "10px";
  toast.style.fontSize = "13px";
  toast.style.fontWeight = "600";
  toast.style.zIndex = "2000";
  toast.style.backdropFilter = "blur(8px)";
  toast.style.boxShadow = "0 8px 16px rgba(0,0,0,0.3)";
  toast.style.animation = "fadeIn 0.2s ease";
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.2s ease forwards";
    setTimeout(() => toast.remove(), 200);
  }, 1800);
}

// Функция сдвига даты списания при оплате подписки
function shiftSubscriptionDate(dateStr, period) {
  const [year, month, day] = dateStr.split('-').map(Number);
  
  if (period === "monthly") {
    let nextMonth = month;
    let nextYear = year;
    if (month === 12) {
      nextMonth = 1;
      nextYear += 1;
    } else {
      nextMonth += 1;
    }
    const daysInNextMonth = new Date(nextYear, nextMonth, 0).getDate();
    const nextDay = Math.min(day, daysInNextMonth);
    
    const formattedMonth = String(nextMonth).padStart(2, '0');
    const formattedDay = String(nextDay).padStart(2, '0');
    return `${nextYear}-${formattedMonth}-${formattedDay}`;
  } else if (period === "yearly") {
    let nextYear = year + 1;
    let nextDay = day;
    if (month === 2 && day === 29) {
      const isLeap = (nextYear % 4 === 0 && nextYear % 100 !== 0) || (nextYear % 400 === 0);
      if (!isLeap) {
        nextDay = 28;
      }
    }
    const formattedMonth = String(month).padStart(2, '0');
    const formattedDay = String(nextDay).padStart(2, '0');
    return `${nextYear}-${formattedMonth}-${formattedDay}`;
  }
  return dateStr;
}

// Подтверждение оплаты подписки и перенос даты на следующий период
function confirmSubscriptionPayment(subId) {
  const sub = state.subscriptions.find(s => s.id === subId);
  if (!sub) return;

  const nextDateStr = shiftSubscriptionDate(sub.date, sub.period);
  sub.date = nextDateStr;

  saveState("cashback_subs", JSON.stringify(state.subscriptions));
  renderSubscriptions();

  // Уведомление о продлении
  const [ny, nm, nd] = nextDateStr.split('-').map(Number);
  const nextDateObj = new Date(ny, nm - 1, nd);
  const nextDateFormatted = nextDateObj.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  showCopyNotification(`Подписка "${sub.name}" продлена до ${nextDateFormatted}`);
}

// Открытие модалки подписки
function openSubModal(subId = null) {
  const form = document.getElementById("sub-form");
  form.reset();

  const deleteBtn = document.getElementById("btn-delete-sub");
  const singleCalBtn = document.getElementById("btn-export-single-sub-ics");

  if (subId) {
    // Редактирование
    const sub = state.subscriptions.find(s => s.id === subId);
    if (!sub) return;

    document.getElementById("modal-sub-title").textContent = "Изменить подписку";
    document.getElementById("edit-sub-id").value = sub.id;
    document.getElementById("sub-name").value = sub.name;
    document.getElementById("sub-cost").value = sub.cost;
    document.getElementById("sub-period").value = sub.period;
    document.getElementById("sub-date").value = sub.date;
    document.getElementById("sub-card").value = sub.cardId;
    document.getElementById("sub-active").checked = sub.active !== false;

    deleteBtn.style.display = "block";
    if (singleCalBtn) {
      singleCalBtn.style.display = "inline-flex";
      singleCalBtn.onclick = () => exportSubscriptionsToCalendar(sub.id);
    }
  } else {
    // Добавление новой
    document.getElementById("modal-sub-title").textContent = "Новая подписка";
    document.getElementById("edit-sub-id").value = "";
    document.getElementById("sub-active").checked = true;
    deleteBtn.style.display = "none";
    if (singleCalBtn) singleCalBtn.style.display = "none";
    
    // Установка сегодняшней даты по умолчанию
    const todayStr = new Date().toISOString().split("T")[0];
    document.getElementById("sub-date").value = todayStr;
  }

  openModal("sub-modal");
}

// Сохранение / Добавление подписки
function saveSubscription() {
  const form = document.getElementById("sub-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const id = document.getElementById("edit-sub-id").value;
  const name = document.getElementById("sub-name").value.trim();
  const cost = parseInt(document.getElementById("sub-cost").value, 10);
  const period = document.getElementById("sub-period").value;
  const date = document.getElementById("sub-date").value;
  const cardId = document.getElementById("sub-card").value;
  const active = document.getElementById("sub-active").checked;

  if (id) {
    // Редактирование существующей
    const subIndex = state.subscriptions.findIndex(s => s.id === id);
    if (subIndex !== -1) {
      state.subscriptions[subIndex] = { id, name, cost, period, date, cardId, active };
    }
  } else {
    // Добавление новой
    const newId = "sub_" + Date.now();
    state.subscriptions.push({ id: newId, name, cost, period, date, cardId, active });
  }

  saveState("cashback_subs", JSON.stringify(state.subscriptions));
  renderSubscriptions();
  renderAnalytics();
  closeModal("sub-modal");
}

// Удаление подписки
function deleteSubscription() {
  const id = document.getElementById("edit-sub-id").value;
  if (!id) return;

  if (confirm("Вы действительно хотите удалить эту подписку?")) {
    state.subscriptions = state.subscriptions.filter(s => s.id !== id);
    saveState("cashback_subs", JSON.stringify(state.subscriptions));
    renderSubscriptions();
    renderAnalytics();
    closeModal("sub-modal");
  }
}

// Открытие модалки платежа
function openPaymentModal(paymentId = null) {
  const form = document.getElementById("payment-form");
  form.reset();

  const deleteBtn = document.getElementById("btn-delete-payment");

  if (paymentId) {
    // Редактирование
    const pay = state.payments.find(p => p.id === paymentId);
    if (!pay) return;

    document.getElementById("modal-payment-title").textContent = "Изменить платеж";
    document.getElementById("edit-payment-id").value = pay.id;
    document.getElementById("payment-type").value = pay.type;
    document.getElementById("payment-name").value = pay.name;
    document.getElementById("payment-amount").value = pay.amount;
    document.getElementById("payment-date").value = pay.date;
    document.getElementById("payment-note").value = pay.note || "";

    deleteBtn.style.display = "block";
  } else {
    // Добавление нового
    document.getElementById("modal-payment-title").textContent = "Новый платеж";
    document.getElementById("edit-payment-id").value = "";
    deleteBtn.style.display = "none";
    
    // Установка сегодняшней даты по умолчанию
    const todayStr = new Date().toISOString().split("T")[0];
    document.getElementById("payment-date").value = todayStr;
  }

  openModal("payment-modal");
}

// Сохранение / Добавление платежа
function savePayment() {
  const form = document.getElementById("payment-form");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const id = document.getElementById("edit-payment-id").value;
  const type = document.getElementById("payment-type").value;
  const name = document.getElementById("payment-name").value.trim();
  const amount = parseInt(document.getElementById("payment-amount").value, 10);
  const date = document.getElementById("payment-date").value;
  const note = document.getElementById("payment-note").value.trim();

  if (id) {
    // Редактирование существующего
    const payIndex = state.payments.findIndex(p => p.id === id);
    if (payIndex !== -1) {
      state.payments[payIndex] = { id, type, name, amount, date, note };
    }
  } else {
    // Добавление нового
    const newId = "pay_" + Date.now();
    state.payments.push({ id: newId, type, name, amount, date, note });
  }

  saveState("cashback_payments", JSON.stringify(state.payments));
  renderPayments();
  closeModal("payment-modal");
}

// Удаление платежа
function deletePayment() {
  const id = document.getElementById("edit-payment-id").value;
  if (!id) return;

  if (confirm("Вы действительно хотите удалить этот платеж?")) {
    state.payments = state.payments.filter(p => p.id !== id);
    saveState("cashback_payments", JSON.stringify(state.payments));
    renderPayments();
    closeModal("payment-modal");
  }
}

// Вспомогательные функции для модалок
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Блокируем прокрутку фона
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Разблокируем прокрутку фона
}

// -------------------------------------------------------------
// ОБЛАЧНАЯ СИНХРОНИЗАЦИЯ ДАННЫХ
// -------------------------------------------------------------
let isSyncing = false;

// Функция обновления индикатора синхронизации
function updateSyncIndicator(status) {
  const indicator = document.getElementById("sync-indicator");
  if (!indicator) return;

  // Сбрасываем анимацию пульсации
  indicator.classList.remove("sync-pulse");

  if (status === "disconnected") {
    indicator.style.background = "#a0a0ab";
    indicator.title = "Синхронизация отключена";
  } else if (status === "syncing") {
    indicator.style.background = "#ff9800";
    indicator.title = "Синхронизация с облаком...";
    indicator.classList.add("sync-pulse");
  } else if (status === "synced") {
    indicator.style.background = "#4caf50";
    indicator.title = "Синхронизировано с облаком";
  } else if (status === "error") {
    indicator.style.background = "#f44336";
    indicator.title = "Ошибка авто-сохранения (проверьте интернет)";
  }
}

// Функция-обертка для сохранения данных с авто-синхронизацией
function saveState(key, value) {
  localStorage.setItem(key, value);
  if (!isSyncing && ["cashback_cards", "cashback_subs", "cashback_payments", "cashback_user_synonyms", "cashback_history", "cashback_deposits"].includes(key)) {
    pushDataToCloud();
  }
}

async function pushDataToCloud() {
  if (isSyncing) return;
  const key = localStorage.getItem("sync_key");
  if (!key) return;

  updateSyncIndicator("syncing");

  const data = {
    cashback_cards: JSON.parse(localStorage.getItem("cashback_cards") || "[]"),
    cashback_subs: JSON.parse(localStorage.getItem("cashback_subs") || "[]"),
    cashback_payments: JSON.parse(localStorage.getItem("cashback_payments") || "[]"),
    cashback_user_synonyms: JSON.parse(localStorage.getItem("cashback_user_synonyms") || "{}"),
    cashback_history: JSON.parse(localStorage.getItem("cashback_history") || "[]"),
    cashback_deposits: JSON.parse(localStorage.getItem("cashback_deposits") || "[]")
  };

  try {
    const response = await fetch('/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, data })
    });
    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || 'Ошибка сохранения');
    }
    console.log('Данные успешно сохранены в облаке Vercel KV!');
    updateSyncIndicator("synced");
  } catch (error) {
    console.error('Ошибка авто-сохранения в облако:', error);
    updateSyncIndicator("error");
  }
}

async function pullDataFromCloud(key) {
  if (!key) return false;
  
  updateSyncIndicator("syncing");
  try {
    const res = await fetch(`/api/sync?key=${encodeURIComponent(key)}`);
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || 'Ошибка загрузки');
    }
    const result = await res.json();
    
    if (result.found && result.data) {
      const data = result.data;
      
      isSyncing = true; // Отключаем перехват во время загрузки
      
      if (data.cashback_cards) {
        state.cards = data.cashback_cards;
        
        // Мигрируем подгруженные из облака карты только один раз при первом запуске этой версии (v9 Декабрь)
        if (!localStorage.getItem("cashback_v9_december_categories_updated")) {
          const didMigrateCloud = migrateCardCategories(state.cards);
          localStorage.setItem("cashback_cards", JSON.stringify(state.cards));
          
          if (didMigrateCloud) {
            // Если категории изменились, сразу отправляем обновленные данные обратно в облако
            setTimeout(() => {
              pushDataToCloud().catch(err => console.error("Ошибка автосинхронизации после облачной миграции:", err));
            }, 500);
          }
          localStorage.setItem("cashback_v9_december_categories_updated", "true");
        } else {
          localStorage.setItem("cashback_cards", JSON.stringify(state.cards));
        }
      }
      if (data.cashback_subs) {
        localStorage.setItem("cashback_subs", JSON.stringify(data.cashback_subs));
        state.subscriptions = data.cashback_subs;
      }
      if (data.cashback_payments) {
        localStorage.setItem("cashback_payments", JSON.stringify(data.cashback_payments));
        state.payments = data.cashback_payments;
      }
      if (data.cashback_user_synonyms) {
        localStorage.setItem("cashback_user_synonyms", JSON.stringify(data.cashback_user_synonyms));
        state.userSynonyms = data.cashback_user_synonyms;
      }
      if (data.cashback_history) {
        localStorage.setItem("cashback_history", JSON.stringify(data.cashback_history));
        state.cashbackHistory = data.cashback_history;
      }
      if (data.cashback_deposits) {
        localStorage.setItem("cashback_deposits", JSON.stringify(data.cashback_deposits));
        state.deposits = data.cashback_deposits;
      }
      
      isSyncing = false;
      
      // Обновляем UI
      renderCards();
      renderSubscriptions();
      renderPayments();
      renderAnalytics();
      updateMonthTitle();
      
      updateSyncIndicator("synced");
      return true;
    }
    updateSyncIndicator("synced");
    return false;
  } catch (error) {
    console.error('Ошибка загрузки данных из облака:', error);
    updateSyncIndicator("error");
    throw error;
  }
}

function initSyncUI() {
  const syncKeyInput = document.getElementById("sync-key-input");
  const saveSyncKeyBtn = document.getElementById("btn-save-sync-key");
  const syncActiveActions = document.getElementById("sync-active-actions");
  const syncNowBtn = document.getElementById("btn-sync-now");
  const disconnectSyncBtn = document.getElementById("btn-disconnect-sync");
  const statusMsg = document.getElementById("settings-status-msg");

  const storedKey = localStorage.getItem("sync_key");

  function showStatus(text, isError = false) {
    if (!statusMsg) return;
    statusMsg.style.display = "block";
    statusMsg.style.color = isError ? "#f44336" : "#4caf50";
    statusMsg.innerText = text;
  }

  if (storedKey) {
    if (syncKeyInput) {
      syncKeyInput.value = storedKey;
      syncKeyInput.disabled = true;
    }
    if (saveSyncKeyBtn) saveSyncKeyBtn.style.display = "none";
    if (syncActiveActions) syncActiveActions.style.display = "flex";
  } else {
    if (syncKeyInput) {
      syncKeyInput.value = "";
      syncKeyInput.disabled = false;
    }
    if (saveSyncKeyBtn) saveSyncKeyBtn.style.display = "block";
    if (syncActiveActions) syncActiveActions.style.display = "none";
  }

  if (saveSyncKeyBtn && syncKeyInput) {
    saveSyncKeyBtn.onclick = async () => {
      const key = syncKeyInput.value.trim();
      if (!key) {
        showStatus("Введите ключ!", true);
        return;
      }

      saveSyncKeyBtn.disabled = true;
      showStatus("Подключение к облаку...");

      try {
        const hasData = await pullDataFromCloud(key);
        localStorage.setItem("sync_key", key); // Сохраняем только при успехе
        
        if (hasData) {
          showStatus("Успешно подключено! Загружены данные из облака.");
        } else {
          showStatus("Создан новый ключ! Выгрузка локальных данных...");
          await pushDataToCloud();
          showStatus("Успешно подключено! Локальные данные сохранены в облако.");
        }

        setTimeout(() => {
          location.reload();
        }, 1500);

      } catch (err) {
        localStorage.removeItem("sync_key");
        saveSyncKeyBtn.disabled = false;
        showStatus("Ошибка подключения! Проверьте Storage в Vercel.", true);
      }
    };
  }

  if (disconnectSyncBtn) {
    disconnectSyncBtn.onclick = () => {
      localStorage.removeItem("sync_key");
      updateSyncIndicator("disconnected");
      showStatus("Синхронизация отключена! Перезагрузка...");
      setTimeout(() => {
        location.reload();
      }, 1200);
    };
  }

  if (syncNowBtn) {
    syncNowBtn.onclick = async () => {
      const key = localStorage.getItem("sync_key");
      if (!key) return;

      syncNowBtn.disabled = true;
      showStatus("Синхронизация...");
      try {
        await pullDataFromCloud(key);
        showStatus("Успешно синхронизировано!");
        setTimeout(() => {
          statusMsg.style.display = "none";
          syncNowBtn.disabled = false;
        }, 2000);
      } catch (err) {
        showStatus("Ошибка загрузки данных!", true);
        syncNowBtn.disabled = false;
      }
    };
  }
}

// -------------------------------------------------------------
// События
// -------------------------------------------------------------
function setupEventListeners() {
  // Закрытие модалок при клике на крестик или бэкдроп
  document.getElementById("btn-close-card").onclick = () => closeModal("card-modal");
  document.getElementById("btn-close-sub").onclick = () => closeModal("sub-modal");
  document.getElementById("btn-close-mcc").onclick = () => closeModal("mcc-modal");
  document.getElementById("btn-close-payment").onclick = () => closeModal("payment-modal");
  document.getElementById("btn-close-settings").onclick = () => closeModal("settings-modal");

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.onclick = (e) => {
      const modal = e.target.closest(".modal");
      if (modal) closeModal(modal.id);
    };
  });

  // Действия в модалках
  document.getElementById("btn-save-card").onclick = saveCardEdits;
  document.getElementById("btn-delete-card").onclick = deleteCard;
  document.getElementById("btn-add-category-row").onclick = () => addCategoryRow();
  document.getElementById("btn-save-sub").onclick = saveSubscription;
  document.getElementById("btn-delete-sub").onclick = deleteSubscription;
  document.getElementById("btn-save-payment").onclick = savePayment;
  document.getElementById("btn-delete-payment").onclick = deletePayment;

  // Добавление подписки (FAB)
  document.getElementById("btn-add-sub").onclick = () => openSubModal();

  // Добавление платежа (FAB)
  document.getElementById("btn-add-payment").onclick = () => openPaymentModal();

  // Добавление новой карты
  document.getElementById("btn-add-card").onclick = () => openCardModal();

  // Живое превью в форме карты и форматирование данных
  document.getElementById("edit-card-bank").oninput = syncCardPreview;
  document.getElementById("edit-card-type").oninput = syncCardPreview;
  document.getElementById("edit-card-number").oninput = syncCardPreview;
  document.getElementById("edit-card-expiry").oninput = syncCardPreview;
  document.getElementById("edit-card-cvv").oninput = syncCardPreview;
  document.getElementById("edit-card-theme").onchange = syncCardPreview;
  document.getElementById("edit-card-network").onchange = syncCardPreview;

  // Инициализация кнопок копирования
  setupCopyActions();

  // Сортировка подписок
  const sortSelect = document.getElementById("btn-sort");
  if (sortSelect) {
    sortSelect.value = state.sortMode || "date-asc";
    sortSelect.onchange = (e) => {
      state.sortMode = e.target.value;
      localStorage.setItem("sub_sort_mode", state.sortMode);
      renderSubscriptions();
    };
  }

  // Обработка поиска по кешбэку
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("btn-clear-search");
  
  if (searchInput) {
    searchInput.oninput = (e) => {
      handleSearch(e.target.value);
    };
  }
  
  if (clearSearchBtn) {
    clearSearchBtn.onclick = () => {
      if (searchInput) {
        searchInput.value = "";
        handleSearch("");
        searchInput.focus();
      }
    };
  }

  // Кнопка вызова справочника MCC
  const mccBtn = document.getElementById("btn-mcc-guide");
  if (mccBtn) {
    mccBtn.onclick = () => {
      renderMccGuide();
      openModal("mcc-modal");
    };
  }

  // Кнопка вызова настроек
  const openSettingsBtn = document.getElementById("btn-open-settings");
  if (openSettingsBtn) {
    openSettingsBtn.onclick = () => {
      openModal("settings-modal");
    };
  }

  // Экспорт данных
  const exportBtn = document.getElementById("btn-export-data");
  if (exportBtn) {
    exportBtn.onclick = () => {
      const data = {
        cashback_cards: JSON.parse(localStorage.getItem("cashback_cards") || "[]"),
        cashback_subs: JSON.parse(localStorage.getItem("cashback_subs") || "[]"),
        cashback_payments: JSON.parse(localStorage.getItem("cashback_payments") || "[]"),
        cashback_user_synonyms: JSON.parse(localStorage.getItem("cashback_user_synonyms") || "{}"),
        cashback_history: JSON.parse(localStorage.getItem("cashback_history") || "[]"),
        cashback_deposits: JSON.parse(localStorage.getItem("cashback_deposits") || "[]")
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cashback_backup_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    };
  }

  // Импорт данных
  const importTriggerBtn = document.getElementById("btn-import-trigger");
  const importInput = document.getElementById("import-file-input");
  if (importTriggerBtn && importInput) {
    importTriggerBtn.onclick = () => {
      importInput.click();
    };

    importInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = async function(evt) {
        try {
          const data = JSON.parse(evt.target.result);
          
          if (data.cashback_cards) {
            localStorage.setItem("cashback_cards", JSON.stringify(data.cashback_cards));
          }
          if (data.cashback_subs) {
            localStorage.setItem("cashback_subs", JSON.stringify(data.cashback_subs));
          }
          if (data.cashback_payments) {
            localStorage.setItem("cashback_payments", JSON.stringify(data.cashback_payments));
          }
          if (data.cashback_user_synonyms) {
            localStorage.setItem("cashback_user_synonyms", JSON.stringify(data.cashback_user_synonyms));
          }
          if (data.cashback_history) {
            localStorage.setItem("cashback_history", JSON.stringify(data.cashback_history));
          }
          if (data.cashback_deposits) {
            localStorage.setItem("cashback_deposits", JSON.stringify(data.cashback_deposits));
          }
          
          const statusMsg = document.getElementById("settings-status-msg");
          if (statusMsg) {
            statusMsg.style.display = "block";
            statusMsg.style.color = "#4caf50";
            statusMsg.innerText = "Данные импортированы! Синхронизация с облаком...";
          }

          const storedKey = localStorage.getItem("sync_key");
          if (storedKey) {
            try {
              await pushDataToCloud();
              if (statusMsg) {
                statusMsg.innerText = "Данные импортированы и синхронизированы! Перезагрузка...";
              }
            } catch (syncErr) {
              console.error("Ошибка синхронизации после импорта:", syncErr);
            }
          }
          
          setTimeout(() => {
            location.reload();
          }, 1500);
          
        } catch (err) {
          console.error("Ошибка импорта:", err);
          const statusMsg = document.getElementById("settings-status-msg");
          if (statusMsg) {
            statusMsg.style.display = "block";
            statusMsg.style.color = "#f44336";
            statusMsg.innerText = "Ошибка: неверный формат файла!";
          }
        }
      };
      reader.readAsText(file);
    };
  }

  // Инициализация интерфейса синхронизации
  initSyncUI();

  // Инициализация интерфейса аналитики и вкладов
  setupAnalyticsEventListeners();
}

// -------------------------------------------------------------
// Уведомления, Напоминания (Календарь .ics) и Бейджи навигации
// -------------------------------------------------------------

function getMonthlySubscriptionsSpend() {
  if (!Array.isArray(state.subscriptions)) return 0;
  let totalMonthly = 0;
  state.subscriptions.forEach(sub => {
    if (sub.active === false) return;
    const cost = Number(sub.cost) || 0;
    if (sub.period === "yearly") {
      totalMonthly += Math.round(cost / 12);
    } else {
      totalMonthly += cost;
    }
  });
  return totalMonthly;
}

function getUpcomingSubscriptions(maxDays = 3) {
  if (!Array.isArray(state.subscriptions)) return [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return state.subscriptions
    .filter(sub => sub.active !== false && sub.date)
    .map(sub => {
      const parts = sub.date.split('-').map(Number);
      if (parts.length !== 3) return null;
      const subDate = new Date(parts[0], parts[1] - 1, parts[2]);
      const diffDays = Math.round((subDate - today) / (1000 * 60 * 60 * 24));
      return { sub, diffDays };
    })
    .filter(item => item && item.diffDays <= maxDays)
    .sort((a, b) => a.diffDays - b.diffDays);
}

function updateNavBadges() {
  const subsBadge = document.getElementById("nav-badge-subs");
  if (subsBadge) {
    const dueSubs = getUpcomingSubscriptions(3).length;
    if (dueSubs > 0) {
      subsBadge.textContent = dueSubs > 9 ? "9+" : String(dueSubs);
      subsBadge.style.display = "inline-block";
    } else {
      subsBadge.style.display = "none";
    }
  }

  const payBadge = document.getElementById("nav-badge-payments");
  if (payBadge && Array.isArray(state.payments)) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let duePayments = 0;
    state.payments.forEach(pay => {
      if (!pay.date) return;
      const payDate = new Date(pay.date);
      payDate.setHours(0, 0, 0, 0);
      const diffDays = Math.ceil((payDate - today) / (1000 * 60 * 60 * 24));
      if (diffDays <= 3) duePayments++;
    });
    if (duePayments > 0) {
      payBadge.textContent = duePayments > 9 ? "9+" : String(duePayments);
      payBadge.style.display = "inline-block";
    } else {
      payBadge.style.display = "none";
    }
  }
}

function escapeIcsText(str) {
  return String(str || "")
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function formatIcsDateOnly(dateStr) {
  return String(dateStr || "").replace(/-/g, "");
}

function addOneDayIcs(dateStr) {
  const parts = String(dateStr || "").split('-').map(Number);
  if (parts.length !== 3) return formatIcsDateOnly(dateStr);
  const d = new Date(parts[0], parts[1] - 1, parts[2] + 1);
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
}

function exportSubscriptionsToCalendar(singleSubId = null) {
  const subs = singleSubId
    ? state.subscriptions.filter(s => s.id === singleSubId)
    : state.subscriptions.filter(s => s.active !== false && s.date);

  if (subs.length === 0) {
    showCopyNotification("Нет активных подписок для добавления в Календарь");
    return;
  }

  const dtStamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const events = subs.map(sub => {
    const linkedCard = state.cards.find(c => c.id === sub.cardId);
    const cardLabel = linkedCard ? linkedCard.name : "Не указана";
    const start = formatIcsDateOnly(sub.date);
    const end = addOneDayIcs(sub.date);
    const rrule = sub.period === "yearly" ? "FREQ=YEARLY" : "FREQ=MONTHLY";
    const summary = escapeIcsText(`Оплата: ${sub.name} (${Number(sub.cost).toLocaleString('ru-RU')} ₽)`);
    const desc = escapeIcsText(`Подписка: ${sub.name}\\nСумма: ${sub.cost} ₽\\nКарта: ${cardLabel}`);
    const uid = `sub-${sub.id}@my-cashback.local`;

    return [
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `RRULE:${rrule}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${desc}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcsText(`Завтра списание: ${sub.name} — ${sub.cost} ₽`)}`,
      "TRIGGER:-PT14H",
      "END:VALARM",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeIcsText(`Сегодня списание: ${sub.name} — ${sub.cost} ₽`)}`,
      "TRIGGER:PT10H",
      "END:VALARM",
      "END:VEVENT"
    ].join("\r\n");
  }).join("\r\n");

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//My Cashback//Subscriptions Reminders//RU",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:Подписки",
    events,
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = singleSubId ? `podpiska-${singleSubId}.ics` : "podpiski-napominaniya.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);

  showCopyNotification(
    singleSubId
      ? "Файл .ics создан — откройте его, чтобы добавить в Календарь"
      : `Подготовлено напоминаний: ${subs.length}. Откройте файл для добавления в Календарь`
  );
}

function checkAndNotifyUpcomingSubscriptions(forceShow = false) {
  const enabled = localStorage.getItem("sub_local_notifs") === "true";
  if (!enabled && !forceShow) return;

  const due = getUpcomingSubscriptions(3);
  if (due.length === 0) return;

  const todayKey = new Date().toISOString().split("T")[0];
  if (!forceShow && localStorage.getItem("sub_notif_last_date") === todayKey) {
    return;
  }

  const lines = due.slice(0, 3).map(({ sub, diffDays }) => {
    const when = diffDays < 0 ? "просрочено" : diffDays === 0 ? "сегодня" : diffDays === 1 ? "завтра" : `через ${diffDays} дн.`;
    return `${sub.name} (${sub.cost} ₽ — ${when})`;
  });
  const bodyText = lines.join(", ") + (due.length > 3 ? ` и ещё ${due.length - 3}` : "");

  localStorage.setItem("sub_notif_last_date", todayKey);

  if ("Notification" in window && Notification.permission === "granted") {
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then(reg => {
        if (reg && reg.showNotification) {
          reg.showNotification("Ближайшие оплаты подписок", {
            body: bodyText,
            icon: "./icon.svg",
            badge: "./icon.svg",
            tag: "subs-reminder"
          });
        }
      }).catch(() => {});
    } else {
      try {
        new Notification("Ближайшие оплаты подписок", { body: bodyText, icon: "./icon.svg" });
      } catch (e) {}
    }
  } else {
    showCopyNotification(`Напоминание: ${bodyText}`);
  }
}

function initNotificationSettingsUI() {
  const toggle = document.getElementById("toggle-local-notifs");
  if (!toggle) return;

  toggle.checked = localStorage.getItem("sub_local_notifs") === "true";
  toggle.onchange = async () => {
    if (toggle.checked) {
      if ("Notification" in window && Notification.permission === "default") {
        try {
          await Notification.requestPermission();
        } catch (e) {}
      }
      localStorage.setItem("sub_local_notifs", "true");
      localStorage.removeItem("sub_notif_last_date");
      showCopyNotification("Уведомления о подписках включены");
      checkAndNotifyUpcomingSubscriptions(true);
    } else {
      localStorage.setItem("sub_local_notifs", "false");
      showCopyNotification("Уведомления отключены");
    }
  };

  const exportBarBtn = document.getElementById("btn-export-subs-ics");
  if (exportBarBtn) exportBarBtn.onclick = () => exportSubscriptionsToCalendar();

  const exportSettingsBtn = document.getElementById("btn-settings-export-ics");
  if (exportSettingsBtn) exportSettingsBtn.onclick = () => exportSubscriptionsToCalendar();

  const notifShortcutBtn = document.getElementById("btn-sub-notif-toggle");
  if (notifShortcutBtn) {
    notifShortcutBtn.onclick = () => openModal("settings-modal");
  }
}

// -------------------------------------------------------------
// Вспомогательный iPhone-безопасный выбор месяца (select + stepper)
// -------------------------------------------------------------
const RU_MONTH_NAMES_FULL = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];
const RU_MONTH_NAMES_SHORT = [
  "Янв", "Фев", "Мар", "Апр", "Май", "Июн",
  "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"
];

function getMonthKeyFromDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function formatMonthKeyFull(monthKey) {
  if (!monthKey || !monthKey.includes("-")) return monthKey || "";
  const [y, m] = monthKey.split("-").map(Number);
  return `${RU_MONTH_NAMES_FULL[m - 1] || m} ${y}`;
}

function shiftMonthKey(monthKey, deltaMonths) {
  const parts = (monthKey || "").split("-").map(Number);
  const now = new Date();
  const y = parts.length === 2 ? parts[0] : now.getFullYear();
  const m = parts.length === 2 ? parts[1] - 1 : now.getMonth();
  const next = new Date(y, m + deltaMonths, 1);
  return getMonthKeyFromDate(next);
}

function initMonthStepper({ monthSelectId, yearSelectId, hiddenInputId, prevBtnId, nextBtnId, onChange }) {
  const monthSel = document.getElementById(monthSelectId);
  const yearSel = document.getElementById(yearSelectId);
  const hiddenInp = document.getElementById(hiddenInputId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  if (!monthSel || !yearSel || !hiddenInp) return;

  if (monthSel.options.length === 0) {
    RU_MONTH_NAMES_FULL.forEach((name, idx) => {
      const opt = document.createElement("option");
      opt.value = String(idx + 1).padStart(2, "0");
      opt.textContent = name;
      monthSel.appendChild(opt);
    });
  }

  if (yearSel.options.length === 0) {
    const curYear = new Date().getFullYear();
    for (let y = curYear - 3; y <= curYear + 2; y++) {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      yearSel.appendChild(opt);
    }
  }

  const syncFromSelects = () => {
    const val = `${yearSel.value}-${monthSel.value}`;
    hiddenInp.value = val;
    if (typeof onChange === "function") onChange(val);
  };

  monthSel.onchange = syncFromSelects;
  yearSel.onchange = syncFromSelects;

  if (prevBtn) {
    prevBtn.onclick = () => {
      const nextKey = shiftMonthKey(hiddenInp.value, -1);
      setMonthStepperValue({ monthSelectId, yearSelectId, hiddenInputId }, nextKey);
      if (typeof onChange === "function") onChange(nextKey);
    };
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      const nextKey = shiftMonthKey(hiddenInp.value, 1);
      setMonthStepperValue({ monthSelectId, yearSelectId, hiddenInputId }, nextKey);
      if (typeof onChange === "function") onChange(nextKey);
    };
  }
}

function setMonthStepperValue({ monthSelectId, yearSelectId, hiddenInputId }, monthKey) {
  const monthSel = document.getElementById(monthSelectId);
  const yearSel = document.getElementById(yearSelectId);
  const hiddenInp = document.getElementById(hiddenInputId);
  if (!monthSel || !yearSel || !hiddenInp || !monthKey) return;

  const [yStr, mStr] = monthKey.split("-");
  if (!yStr || !mStr) return;

  // Если нужного года нет в списке — добавляем
  if (!Array.from(yearSel.options).some(o => o.value === yStr)) {
    const opt = document.createElement("option");
    opt.value = yStr;
    opt.textContent = yStr;
    yearSel.appendChild(opt);
  }

  yearSel.value = yStr;
  monthSel.value = mStr.padStart(2, "0");
  hiddenInp.value = `${yStr}-${mStr.padStart(2, "0")}`;
}

// -------------------------------------------------------------
// Аналитика, История кешбэка и Учёт вкладов
// -------------------------------------------------------------

// Обновление визуального выделения быстрых пиллов в модалке "Завершить месяц"
function syncCloseMonthQuickPills(selectedMonthKey) {
  const prevBtn = document.getElementById("btn-close-month-prev");
  const currBtn = document.getElementById("btn-close-month-curr");
  const confirmBtn = document.getElementById("btn-confirm-close-month");

  if (prevBtn) prevBtn.classList.toggle("active", prevBtn.dataset.monthKey === selectedMonthKey);
  if (currBtn) currBtn.classList.toggle("active", currBtn.dataset.monthKey === selectedMonthKey);
  if (confirmBtn && selectedMonthKey) {
    confirmBtn.textContent = `Зафиксировать за ${formatMonthKeyFull(selectedMonthKey)}`;
  }
}

// Открытие модалки завершения месяца
function openCloseMonthModal() {
  const summaryContainer = document.getElementById("close-month-cards-summary");
  if (!summaryContainer) return;

  const now = new Date();
  const currMonthKey = getMonthKeyFromDate(now);
  const prevMonthKey = getMonthKeyFromDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));

  // Умный выбор месяца: если сейчас 1–15 число и прошлый месяц ещё не записан, выбираем прошлый месяц
  const prevExists = Array.isArray(state.cashbackHistory) &&
    state.cashbackHistory.some(h => h.monthKey === prevMonthKey && Number(h.totalCashback) > 0);
  const defaultMonthKey = (now.getDate() <= 15 && !prevExists) ? prevMonthKey : currMonthKey;

  initMonthStepper({
    monthSelectId: "close-month-select",
    yearSelectId: "close-year-select",
    hiddenInputId: "close-month-key",
    prevBtnId: "close-month-step-prev",
    nextBtnId: "close-month-step-next",
    onChange: (mk) => syncCloseMonthQuickPills(mk)
  });

  setMonthStepperValue(
    { monthSelectId: "close-month-select", yearSelectId: "close-year-select", hiddenInputId: "close-month-key" },
    defaultMonthKey
  );

  const prevBtn = document.getElementById("btn-close-month-prev");
  const currBtn = document.getElementById("btn-close-month-curr");
  const hintEl = document.getElementById("close-month-smart-hint");

  if (prevBtn) {
    prevBtn.dataset.monthKey = prevMonthKey;
    prevBtn.textContent = formatMonthKeyFull(prevMonthKey);
    prevBtn.onclick = () => {
      setMonthStepperValue(
        { monthSelectId: "close-month-select", yearSelectId: "close-year-select", hiddenInputId: "close-month-key" },
        prevMonthKey
      );
      syncCloseMonthQuickPills(prevMonthKey);
    };
  }

  if (currBtn) {
    currBtn.dataset.monthKey = currMonthKey;
    currBtn.textContent = formatMonthKeyFull(currMonthKey);
    currBtn.onclick = () => {
      setMonthStepperValue(
        { monthSelectId: "close-month-select", yearSelectId: "close-year-select", hiddenInputId: "close-month-key" },
        currMonthKey
      );
      syncCloseMonthQuickPills(currMonthKey);
    };
  }

  if (hintEl) {
    if (defaultMonthKey === prevMonthKey) {
      hintEl.textContent = `Начало месяца — по умолчанию выбран прошлый месяц (${formatMonthKeyFull(prevMonthKey)}).`;
      hintEl.style.display = "block";
    } else {
      hintEl.style.display = "none";
    }
  }

  syncCloseMonthQuickPills(defaultMonthKey);

  const totalCashback = state.cards.reduce((sum, c) => sum + (Number(c.accumulated) || 0), 0);
  
  if (state.cards.length === 0) {
    summaryContainer.innerHTML = `<p style="color: var(--text-secondary); text-align: center;">У вас нет добавленных карт</p>`;
  } else {
    let cardsHtml = state.cards.map(c => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px dashed rgba(255,255,255,0.06); font-size: 13px;">
        <span style="color: var(--text-primary); font-weight: 500;">${c.bank ? c.bank + ' — ' : ''}${c.name}</span>
        <strong style="color: var(--accent-color);">${(Number(c.accumulated) || 0).toLocaleString('ru-RU')} ₽</strong>
      </div>
    `).join('');

    cardsHtml += `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px; padding-top: 6px; font-weight: 700; font-size: 14px;">
        <span>Итого за месяц:</span>
        <span style="color: #30d158; font-size: 16px;">${totalCashback.toLocaleString('ru-RU')} ₽</span>
      </div>
    `;
    summaryContainer.innerHTML = cardsHtml;
  }

  openModal("close-month-modal");
}

// Завершение выбранного месяца и сохранение итогов
function confirmCloseMonth() {
  const monthKey = document.getElementById("close-month-key")?.value || getMonthKeyFromDate(new Date());
  const label = formatMonthKeyFull(monthKey);

  let totalCashback = 0;
  const byCard = {};
  const bankMap = {};
  
  state.cards.forEach(c => {
    const amt = Number(c.accumulated) || 0;
    if (amt > 0) {
      const normBank = normalizeBankName(c.bank || c.name);
      bankMap[normBank] = (bankMap[normBank] || 0) + amt;
    }
    byCard[c.id] = { name: c.name, bank: c.bank, amount: amt };
    totalCashback += amt;
    c.accumulated = 0; // Сброс накопительного кешбэка по карте для нового месяца
  });

  const byBank = Object.entries(bankMap).map(([bank, amount]) => ({ bank, amount }));

  const existingIdx = state.cashbackHistory.findIndex(h => h.monthKey === monthKey);
  if (existingIdx >= 0) {
    const existing = state.cashbackHistory[existingIdx];
    const mergedBanks = {};
    if (Array.isArray(existing.byBank) && existing.byBank.length > 0) {
      existing.byBank.forEach(b => {
        const k = normalizeBankName(b.bank);
        mergedBanks[k] = (mergedBanks[k] || 0) + (Number(b.amount) || 0);
      });
    } else if (existing.byCard) {
      Object.values(existing.byCard).forEach(c => {
        if (c && Number(c.amount) > 0) {
          const k = normalizeBankName(c.bank || c.name);
          mergedBanks[k] = (mergedBanks[k] || 0) + Number(c.amount);
        }
      });
    }
    Object.entries(bankMap).forEach(([k, amt]) => {
      mergedBanks[k] = (mergedBanks[k] || 0) + amt;
    });

    existing.totalCashback = (Number(existing.totalCashback) || 0) + totalCashback;
    existing.byBank = Object.entries(mergedBanks).map(([bank, amount]) => ({ bank, amount }));
    existing.byCard = { ...(existing.byCard || {}), ...byCard };
    existing.timestamp = Date.now();
  } else {
    state.cashbackHistory.unshift({
      id: Date.now().toString(),
      monthKey,
      label,
      totalCashback,
      byBank,
      byCard,
      timestamp: Date.now()
    });
  }

  state.cashbackHistory.sort((a, b) => (b.monthKey || "").localeCompare(a.monthKey || ""));

  saveState("cashback_history", JSON.stringify(state.cashbackHistory));
  saveState("cashback_cards", JSON.stringify(state.cards));

  closeModal("close-month-modal");
  renderCards();
  updateMonthTitle();
  renderAnalytics();
  showCopyNotification(`Кешбэк за ${label} зафиксирован (+${totalCashback.toLocaleString('ru-RU')} ₽)`);
}

// Открытие модалки добавления/редактирования вклада
function openDepositModal(depositId = null) {
  const form = document.getElementById("deposit-form");
  const titleEl = document.getElementById("deposit-modal-title");
  const deleteBtn = document.getElementById("btn-delete-deposit");
  if (!form) return;

  form.reset();
  document.getElementById("deposit-id").value = "";

  if (depositId) {
    const deposit = state.deposits.find(d => d.id === depositId);
    if (deposit) {
      document.getElementById("deposit-id").value = deposit.id;
      document.getElementById("deposit-bank").value = deposit.bank || "";
      document.getElementById("deposit-name").value = deposit.name || "";
      document.getElementById("deposit-amount").value = deposit.amount || 0;
      document.getElementById("deposit-rate").value = deposit.rate || 0;
      document.getElementById("deposit-payout-day").value = deposit.payoutDay || 1;
      
      const accountTypeEl = document.getElementById("deposit-account-type");
      if (accountTypeEl) {
        accountTypeEl.value = deposit.accountType || (deposit.calcType === "auto" ? "deposit" : "savings");
      }

      if (titleEl) titleEl.textContent = "Редактировать счёт / вклад";
      if (deleteBtn) deleteBtn.style.display = "block";
    }
  } else {
    if (titleEl) titleEl.textContent = "Добавить счёт / вклад";
    if (deleteBtn) deleteBtn.style.display = "none";
  }

  openModal("deposit-modal");
}

// Сохранение вклада / накопительного счёта
function saveDeposit(e) {
  if (e) e.preventDefault();
  
  const id = document.getElementById("deposit-id").value;
  const bank = document.getElementById("deposit-bank").value.trim();
  const name = document.getElementById("deposit-name").value.trim();
  const amount = Number(document.getElementById("deposit-amount").value) || 0;
  const rate = Number(document.getElementById("deposit-rate").value) || 0;
  const payoutDay = Number(document.getElementById("deposit-payout-day").value) || 1;
  const accountTypeEl = document.getElementById("deposit-account-type");
  const accountType = accountTypeEl ? accountTypeEl.value : "savings";
  const calcType = accountType === "deposit" ? "auto" : "daily";

  if (!bank || !name) return;

  if (id) {
    const deposit = state.deposits.find(d => d.id === id);
    if (deposit) {
      deposit.bank = bank;
      deposit.name = name;
      deposit.amount = amount;
      deposit.rate = rate;
      deposit.payoutDay = payoutDay;
      deposit.accountType = accountType;
      deposit.calcType = calcType;
    }
  } else {
    state.deposits.push({
      id: Date.now().toString(),
      bank,
      name,
      amount,
      rate,
      payoutDay,
      accountType,
      calcType,
      history: []
    });
  }

  saveState("cashback_deposits", JSON.stringify(state.deposits));
  closeModal("deposit-modal");
  renderAnalytics();
}

// Удаление вклада (сохраняет зафиксированные выплаты в архиве)
function deleteDeposit() {
  const id = document.getElementById("deposit-id").value;
  if (!id) return;

  const deposit = state.deposits.find(d => d.id === id);
  if (!deposit) return;

  if (confirm("Закрыть вклад? Все зафиксированные выплаты за прошлые месяцы сохранятся в вашей аналитике.")) {
    if (Array.isArray(deposit.history) && deposit.history.length > 0) {
      deposit.archived = true;
    } else {
      state.deposits = state.deposits.filter(d => d.id !== id);
    }
    saveState("cashback_deposits", JSON.stringify(state.deposits));
    closeModal("deposit-modal");
    renderAnalytics();
  }
}

// Открытие модалки настройки дохода или изменения баланса счёта
function openDepositActionModal(depositId, mode = "payout", targetMonthKey = null) {
  const form = document.getElementById("deposit-action-form");
  if (!form) return;

  form.reset();
  document.getElementById("deposit-action-id").value = depositId;
  document.getElementById("deposit-action-mode").value = mode;

  const deposit = state.deposits.find(d => d.id === depositId);
  if (!deposit) return;

  const titleEl = document.getElementById("deposit-action-modal-title");
  const payoutFields = document.getElementById("deposit-action-payout-fields");
  const balanceFields = document.getElementById("deposit-action-balance-fields");
  const deletePayoutBtn = document.getElementById("btn-delete-deposit-payout");

  const now = new Date();
  const currentMonthKey = targetMonthKey || getMonthKeyFromDate(now);

  if (mode === "payout") {
    if (titleEl) titleEl.textContent = `Доход — ${deposit.name}`;
    if (payoutFields) payoutFields.style.display = "block";
    if (balanceFields) balanceFields.style.display = "none";

    initMonthStepper({
      monthSelectId: "deposit-action-month-select",
      yearSelectId: "deposit-action-year-select",
      hiddenInputId: "deposit-action-month",
      prevBtnId: "deposit-month-step-prev",
      nextBtnId: "deposit-month-step-next",
      onChange: () => updateDepositPayoutModalState()
    });
    setMonthStepperValue(
      { monthSelectId: "deposit-action-month-select", yearSelectId: "deposit-action-year-select", hiddenInputId: "deposit-action-month" },
      currentMonthKey
    );

    updateDepositPayoutModalState();
  } else {
    if (titleEl) titleEl.textContent = `Баланс — ${deposit.name}`;
    if (payoutFields) payoutFields.style.display = "none";
    if (balanceFields) balanceFields.style.display = "block";
    if (deletePayoutBtn) deletePayoutBtn.style.display = "none";

    document.getElementById("deposit-new-balance").value = deposit.amount || 0;
  }

  openModal("deposit-action-modal");
}

// Быстрый вызов настройки дохода
function openDepositIncomeModal(depositId, targetMonthKey = null) {
  openDepositActionModal(depositId, "payout", targetMonthKey);
}
window.openDepositIncomeModal = openDepositIncomeModal;

// Быстрая корректировка баланса кнопками-пресетами (+10k, +50k, etc.)
function adjustBalancePreset(delta) {
  const input = document.getElementById("deposit-new-balance");
  if (!input) return;
  const current = Number(input.value) || 0;
  input.value = Math.max(0, current + delta);
}
window.adjustBalancePreset = adjustBalancePreset;

// Проверка наличия зафиксированного дохода за выбранный месяц и обновление кнопок/подсказок
function updateDepositPayoutModalState() {
  const depositId = document.getElementById("deposit-action-id").value;
  const monthKey = document.getElementById("deposit-action-month").value;
  const deletePayoutBtn = document.getElementById("btn-delete-deposit-payout");
  const hintEl = document.getElementById("deposit-action-calc-hint");
  const amountInput = document.getElementById("deposit-action-amount");

  const deposit = state.deposits.find(d => d.id === depositId);
  if (!deposit || !monthKey) return;

  const expectedMonthly = Math.round((deposit.amount * (deposit.rate / 100)) / 12);
  const existingPayout = deposit.history && deposit.history.find(h => h.monthKey === monthKey);

  if (existingPayout) {
    if (deletePayoutBtn) deletePayoutBtn.style.display = "block";
    if (amountInput) amountInput.value = existingPayout.amount;
    if (hintEl) hintEl.innerHTML = `<span style="color: #30d158; font-weight: 600;">✓ Зафиксирован доход: ${Number(existingPayout.amount).toLocaleString('ru-RU')} ₽</span> (можно изменить или удалить)`;
  } else {
    if (deletePayoutBtn) deletePayoutBtn.style.display = "none";
    if (amountInput) amountInput.value = expectedMonthly > 0 ? expectedMonthly : "";
    if (hintEl) hintEl.innerHTML = `Расчётный прогноз по ставке ${deposit.rate}%: <strong>~${expectedMonthly.toLocaleString('ru-RU')} ₽</strong>. Укажите фактически начисленный банком доход.`;
  }
}

// Отмена/удаление зафиксированного дохода по счёту за выбранный месяц
function deleteDepositPayout() {
  const depositId = document.getElementById("deposit-action-id").value;
  const monthKey = document.getElementById("deposit-action-month").value;
  const deposit = state.deposits.find(d => d.id === depositId);

  if (!deposit || !monthKey) return;

  if (confirm(`Удалить зафиксированный доход за выбранный месяц? Он вернётся к расчётному прогнозу.`)) {
    if (Array.isArray(deposit.history)) {
      deposit.history = deposit.history.filter(h => h.monthKey !== monthKey);
    }
    saveState("cashback_deposits", JSON.stringify(state.deposits));
    closeModal("deposit-action-modal");
    renderAnalytics();
  }
}

// Сохранение действия со счётом (доход или новый баланс)
function saveDepositAction(e) {
  if (e) e.preventDefault();

  const depositId = document.getElementById("deposit-action-id").value;
  const mode = document.getElementById("deposit-action-mode").value;
  const deposit = state.deposits.find(d => d.id === depositId);
  if (!deposit) return;

  if (mode === "payout") {
    const amount = Number(document.getElementById("deposit-action-amount").value) || 0;
    const monthKey = document.getElementById("deposit-action-month").value;

    if (!monthKey) return;

    deposit.history = deposit.history || [];
    const existingIdx = deposit.history.findIndex(h => h.monthKey === monthKey);
    if (existingIdx >= 0) {
      deposit.history[existingIdx].amount = amount;
      deposit.history[existingIdx].timestamp = Date.now();
    } else {
      deposit.history.push({
        id: Date.now().toString(),
        monthKey,
        amount,
        timestamp: Date.now()
      });
    }
  } else if (mode === "balance") {
    const newBalance = Number(document.getElementById("deposit-new-balance").value) || 0;
    deposit.amount = newBalance;
  }

  saveState("cashback_deposits", JSON.stringify(state.deposits));
  closeModal("deposit-action-modal");
  renderAnalytics();
}

// Переключение внутренних подвкладок экрана Аналитики (Обзор / Вклады / История)
function switchAnalyticsSubTab(subTab) {
  const validTabs = ["overview", "deposits", "history"];
  const target = validTabs.includes(subTab) ? subTab : "overview";
  state.analyticsSubTab = target;

  document.querySelectorAll(".analytics-subtab").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-subtab") === target);
  });

  document.querySelectorAll(".analytics-tab-pane").forEach(pane => {
    pane.classList.toggle("active", pane.id === `analytics-tab-${target}`);
  });

  if (target === "overview") {
    requestAnimationFrame(() => scrollAnalyticsChartToEnd());
  }
}

// Единый точный расчёт кешбэка и вкладов за конкретный месяц ("YYYY-MM")
function getMonthMetrics(monthKey) {
  const now = new Date();
  const currentMonthKey = getMonthKeyFromDate(now);

  let monthCashback = 0;
  if (Array.isArray(state.cashbackHistory)) {
    state.cashbackHistory.forEach(h => {
      if (h.monthKey === monthKey) {
        monthCashback += Number(h.totalCashback) || 0;
      }
    });
  }
  if (monthKey === currentMonthKey && Array.isArray(state.cards)) {
    monthCashback += state.cards.reduce((sum, c) => sum + (Number(c.accumulated) || 0), 0);
  }

  let monthDeposits = 0;
  if (Array.isArray(state.deposits)) {
    state.deposits.forEach(dep => {
      let foundPayout = false;
      if (Array.isArray(dep.history)) {
        dep.history.forEach(h => {
          if (h.monthKey === monthKey) {
            monthDeposits += Number(h.amount) || 0;
            foundPayout = true;
          }
        });
      }
      if (!dep.archived && monthKey === currentMonthKey && !foundPayout && dep.amount > 0 && dep.rate > 0) {
        monthDeposits += Math.round((dep.amount * (dep.rate / 100)) / 12);
      }
    });
  }

  return {
    monthKey,
    monthCashback,
    monthDeposits,
    monthTotal: monthCashback + monthDeposits
  };
}

// Прокрутка горизонтального графика вправо (к свежим месяцам)
function scrollAnalyticsChartToEnd() {
  const scrollEl = document.getElementById("analytics-chart-scroll");
  if (!scrollEl) return;

  if (state.selectedChartMonthKey) {
    const selectedEl = scrollEl.querySelector(`.chart-bar-group[data-month-key="${state.selectedChartMonthKey}"]`);
    if (selectedEl && selectedEl.scrollIntoView) {
      selectedEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      return;
    }
  }
  scrollEl.scrollLeft = scrollEl.scrollWidth;
}

// Отрисовка нижнего блока инсайтов на дашборде (среднее/мес + сравнение с подписками)
function renderDashboardInsights({ totalIncome, activeMonthsCount, isSingleMonth }) {
  const insightsEl = document.getElementById("analytics-dashboard-insights");
  if (!insightsEl) return;

  const monthlySubs = getMonthlySubscriptionsSpend();
  const rows = [];

  const monthlyEquivalent = isSingleMonth
    ? totalIncome
    : Math.round(totalIncome / Math.max(1, activeMonthsCount));

  if (!isSingleMonth && totalIncome > 0) {
    rows.push(`
      <div class="insight-row">
        <span class="insight-label">В среднем в месяц${activeMonthsCount > 1 ? ` (за ${activeMonthsCount} мес.)` : ''}</span>
        <span class="insight-val">~${monthlyEquivalent.toLocaleString('ru-RU')} ₽/мес</span>
      </div>
    `);
  }

  if (monthlySubs > 0) {
    const diff = monthlyEquivalent - monthlySubs;
    const pct = Math.round((monthlyEquivalent / monthlySubs) * 100);
    const isPos = diff >= 0;
    const diffText = isPos
      ? `+${diff.toLocaleString('ru-RU')} ₽`
      : `−${Math.abs(diff).toLocaleString('ru-RU')} ₽`;
    rows.push(`
      <div class="insight-row">
        <span class="insight-label">После подписок (${monthlySubs.toLocaleString('ru-RU')} ₽/мес)</span>
        <span class="insight-val">
          ${diffText}
          <span class="insight-badge ${isPos ? 'positive' : 'negative'}">${pct}%</span>
        </span>
      </div>
    `);
  }

  if (rows.length > 0) {
    insightsEl.innerHTML = rows.join("");
    insightsEl.style.display = "flex";
  } else {
    insightsEl.style.display = "none";
  }
}

// Баннер быстрого заполнения прошлого месяца, если он пустой
function updateMissingPrevMonthBanner() {
  const banner = document.getElementById("missing-prev-month-banner");
  const labelEl = document.getElementById("missing-prev-month-label");
  const actionBtn = document.getElementById("btn-fill-prev-month");
  if (!banner || !labelEl || !actionBtn) return;

  const now = new Date();
  const prevMonthKey = getMonthKeyFromDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const hasPrevCashback = Array.isArray(state.cashbackHistory) &&
    state.cashbackHistory.some(h => h.monthKey === prevMonthKey && Number(h.totalCashback) > 0);

  if (!hasPrevCashback) {
    labelEl.textContent = `Кешбэк за ${formatMonthKeyFull(prevMonthKey)} ещё не внесён`;
    actionBtn.onclick = () => openHistoryEntryModal(null, prevMonthKey);
    banner.style.display = "flex";
  } else {
    banner.style.display = "none";
  }
}

// Сводка по вкладам на подвкладке "Вклады"
function renderDepositsSummary() {
  const card = document.getElementById("deposits-summary-card");
  if (!card) return;

  const activeDeposits = (state.deposits || []).filter(d => !d.archived);
  if (activeDeposits.length === 0) {
    card.style.display = "none";
    return;
  }

  const now = new Date();
  const currentMonthKey = getMonthKeyFromDate(now);
  const currMonthShort = RU_MONTH_NAMES_SHORT[now.getMonth()];

  let totalBalance = 0;
  let weightedRateSum = 0;
  let currMonthDepositIncome = 0;

  activeDeposits.forEach(d => {
    const amt = Number(d.amount) || 0;
    const rate = Number(d.rate) || 0;
    totalBalance += amt;
    weightedRateSum += amt * rate;

    const currentPayout = Array.isArray(d.history) ? d.history.find(h => h.monthKey === currentMonthKey) : null;
    if (currentPayout) {
      currMonthDepositIncome += Number(currentPayout.amount) || 0;
    } else if (amt > 0 && rate > 0) {
      currMonthDepositIncome += Math.round((amt * (rate / 100)) / 12);
    }
  });

  const avgRate = totalBalance > 0 ? (weightedRateSum / totalBalance) : 0;

  card.style.display = "grid";
  card.innerHTML = `
    <div class="deposits-summary-main">
      <span class="deposits-summary-label">Общий капитал на счетах</span>
      <span class="deposits-summary-val">${totalBalance.toLocaleString('ru-RU')} ₽</span>
    </div>
    <div>
      <span class="deposits-summary-label">Средняя ставка</span>
      <span class="deposits-summary-subval">${avgRate.toFixed(1)}% годовых</span>
    </div>
    <div>
      <span class="deposits-summary-label">Доход (${currMonthShort})</span>
      <span class="deposits-summary-subval">+${currMonthDepositIncome.toLocaleString('ru-RU')} ₽</span>
    </div>
  `;
}

// Синхронизация визуального выделения кнопок периода
function syncPeriodButtonsUI() {
  const validPeriods = ["3months", "6months", "year", "all"];
  if (!validPeriods.includes(state.analyticsPeriod)) {
    state.analyticsPeriod = "3months";
  }

  document.querySelectorAll(".period-btn").forEach(btn => {
    const isActive = !state.selectedChartMonthKey && btn.getAttribute("data-period") === state.analyticsPeriod;
    btn.classList.toggle("active", isActive);
  });
}

// Главная функция рендеринга аналитики
function renderAnalytics() {
  const validPeriods = ["3months", "6months", "year", "all"];
  if (!validPeriods.includes(state.analyticsPeriod)) {
    state.analyticsPeriod = "3months";
  }

  switchAnalyticsSubTab(state.analyticsSubTab || "overview");
  syncPeriodButtonsUI();
  updateMissingPrevMonthBanner();

  // Собираем список ключей месяцев для графика и вычислений
  renderAnalyticsChart();

  if (state.selectedChartMonthKey) {
    // Отображаем выбранный на графике отдельный месяц
    applySelectedChartMonthView(state.selectedChartMonthKey);
  } else {
    // Отображаем агрегированные данные за выбранный период
    applyPeriodAnalyticsView(state.analyticsPeriod);
  }

  // Рендеринг сводки и списка вкладов
  renderDepositsSummary();
  renderDepositsList();

  // Рендеринг компактной истории кешбэка
  renderCashbackHistoryList();
}

// Отображение сводки и банков за выбранный период (3 мес / 6 мес / Год / Всё)
function applyPeriodAnalyticsView(period) {
  const now = new Date();
  const currentMonthKey = getMonthKeyFromDate(now);

  let monthKeys = [];
  if (period === "all") {
    const allKeysSet = new Set([currentMonthKey]);
    (state.cashbackHistory || []).forEach(h => { if (h.monthKey) allKeysSet.add(h.monthKey); });
    (state.deposits || []).forEach(dep => {
      if (Array.isArray(dep.history)) {
        dep.history.forEach(h => { if (h.monthKey) allKeysSet.add(h.monthKey); });
      }
    });
    monthKeys = Array.from(allKeysSet).sort();
  } else {
    const monthsCount = period === "6months" ? 6 : period === "year" ? 12 : 3;
    for (let i = 0; i < monthsCount; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthKeys.push(getMonthKeyFromDate(d));
    }
  }

  let totalCashback = 0;
  let totalDeposits = 0;
  let activeMonthsCount = 0;

  monthKeys.forEach(mk => {
    const m = getMonthMetrics(mk);
    totalCashback += m.monthCashback;
    totalDeposits += m.monthDeposits;
    if (m.monthTotal > 0) activeMonthsCount++;
  });

  const totalIncome = totalCashback + totalDeposits;

  const totalIncomeEl = document.getElementById("analytics-total-income");
  const cashbackTotalEl = document.getElementById("analytics-cashback-total");
  const depositsTotalEl = document.getElementById("analytics-deposits-total");
  const periodLabelEl = document.getElementById("analytics-period-label");
  const editMonthBtn = document.getElementById("btn-edit-selected-month");
  const banksSubEl = document.getElementById("banks-breakdown-subtitle");
  const chartHintEl = document.getElementById("analytics-chart-hint");

  if (totalIncomeEl) totalIncomeEl.textContent = `${totalIncome.toLocaleString('ru-RU')} ₽`;
  if (cashbackTotalEl) cashbackTotalEl.textContent = `${totalCashback.toLocaleString('ru-RU')} ₽`;
  if (depositsTotalEl) depositsTotalEl.textContent = `${totalDeposits.toLocaleString('ru-RU')} ₽`;

  const periodTextMap = {
    "3months": "За последние 3 месяца",
    "6months": "За последние 6 месяцев",
    "year": "За последний год",
    "all": "За всё время учёта"
  };
  const shortPeriodMap = {
    "3months": "3 мес",
    "6months": "6 мес",
    "year": "Год",
    "all": "Всё время"
  };

  if (periodLabelEl) periodLabelEl.textContent = periodTextMap[period] || "За выбранный период";
  if (editMonthBtn) editMonthBtn.style.display = "none";
  if (banksSubEl) banksSubEl.textContent = shortPeriodMap[period] || "";
  if (chartHintEl) chartHintEl.textContent = "Нажмите на столбец для детализации месяца";

  renderDashboardInsights({ totalIncome, activeMonthsCount, isSingleMonth: false });
  renderBanksBreakdown(monthKeys, period);
}

// Отображение сводки и банков за конкретный выбранный столбец графика
function applySelectedChartMonthView(monthKey) {
  const m = getMonthMetrics(monthKey);
  const fullLabel = formatMonthKeyFull(monthKey);

  const totalIncomeEl = document.getElementById("analytics-total-income");
  const cashbackTotalEl = document.getElementById("analytics-cashback-total");
  const depositsTotalEl = document.getElementById("analytics-deposits-total");
  const periodLabelEl = document.getElementById("analytics-period-label");
  const editMonthBtn = document.getElementById("btn-edit-selected-month");
  const banksSubEl = document.getElementById("banks-breakdown-subtitle");
  const chartHintEl = document.getElementById("analytics-chart-hint");

  if (totalIncomeEl) totalIncomeEl.textContent = `${m.monthTotal.toLocaleString('ru-RU')} ₽`;
  if (cashbackTotalEl) cashbackTotalEl.textContent = `${m.monthCashback.toLocaleString('ru-RU')} ₽`;
  if (depositsTotalEl) depositsTotalEl.textContent = `${m.monthDeposits.toLocaleString('ru-RU')} ₽`;
  if (periodLabelEl) periodLabelEl.textContent = `За ${fullLabel}`;
  if (banksSubEl) banksSubEl.textContent = fullLabel;
  if (chartHintEl) chartHintEl.textContent = "Нажмите ещё раз на столбец или фильтр выше, чтобы сбросить";

  if (editMonthBtn) {
    const existingEntry = (state.cashbackHistory || []).find(h => h.monthKey === monthKey);
    editMonthBtn.textContent = existingEntry ? "✎ Изм." : "+ Внести";
    editMonthBtn.style.display = "inline-flex";
    editMonthBtn.onclick = () => {
      if (existingEntry) {
        openHistoryEntryModal(existingEntry.id);
      } else {
        openHistoryEntryModal(null, monthKey);
      }
    };
  }

  renderDashboardInsights({ totalIncome: m.monthTotal, activeMonthsCount: 1, isSingleMonth: true });
  renderBanksBreakdown([monthKey], "selectedMonth");
}

// Отрисовка столбчатой диаграммы доходов с горизонтальным скроллом
function renderAnalyticsChart() {
  const chartContainer = document.getElementById("analytics-chart-container");
  if (!chartContainer) return;

  const now = new Date();

  // Находим самый ранний месяц среди истории кешбэка и истории вкладов (минимум 6 мес., максимум 18 мес.)
  let maxHistoryOffset = 5;
  const checkMonthKey = (mk) => {
    if (!mk || !mk.includes("-")) return;
    const parts = mk.split("-").map(Number);
    if (parts.length === 2) {
      const [y, m] = parts;
      const offset = (now.getFullYear() - y) * 12 + (now.getMonth() - (m - 1));
      if (offset > maxHistoryOffset) {
        maxHistoryOffset = Math.min(17, offset);
      }
    }
  };

  if (Array.isArray(state.cashbackHistory)) {
    state.cashbackHistory.forEach(h => checkMonthKey(h.monthKey));
  }
  if (Array.isArray(state.deposits)) {
    state.deposits.forEach(dep => {
      if (Array.isArray(dep.history)) {
        dep.history.forEach(h => checkMonthKey(h.monthKey));
      }
    });
  }

  const chartData = [];
  let maxMonthlyVal = 1;

  for (let i = maxHistoryOffset; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = getMonthKeyFromDate(d);
    const monthLabel = RU_MONTH_NAMES_SHORT[d.getMonth()];
    const fullMonthLabel = `${RU_MONTH_NAMES_FULL[d.getMonth()]} ${d.getFullYear()}`;
    const m = getMonthMetrics(monthKey);

    if (m.monthTotal > maxMonthlyVal) maxMonthlyVal = m.monthTotal;

    chartData.push({
      monthLabel,
      fullMonthLabel,
      monthKey,
      monthCashback: m.monthCashback,
      monthDeposits: m.monthDeposits,
      monthTotal: m.monthTotal
    });
  }

  if (chartData.length === 0 || maxMonthlyVal <= 1) {
    chartContainer.innerHTML = `
      <div style="width: 100%; text-align: center; color: var(--text-secondary); padding: 30px 0; font-size: 13px;">
        Нет данных для построения графика. Завершите месяц или добавьте вклад.
      </div>
    `;
    return;
  }

  const chartHtml = chartData.map((item, idx) => {
    const isEmpty = item.monthTotal <= 0;
    const isSelected = state.selectedChartMonthKey === item.monthKey;

    let stackHtml = `<div class="chart-bar-stack is-empty"></div>`;
    if (!isEmpty) {
      const totalHeightPct = Math.min(100, Math.max(14, Math.round((item.monthTotal / maxMonthlyVal) * 100)));
      // Сегменты внутри столбика считаем строго от суммы ЭТОГО месяца (в сумме всегда 100%, без пустых шапок!)
      const depositSharePct = Math.round((item.monthDeposits / item.monthTotal) * 100);
      const cashbackSharePct = 100 - depositSharePct;

      stackHtml = `
        <div class="chart-bar-stack" style="height: ${totalHeightPct}%;">
          ${item.monthDeposits > 0 ? `<div class="bar-segment-deposit" style="height: ${depositSharePct}%;" title="Вклады: ${item.monthDeposits.toLocaleString('ru-RU')} ₽"></div>` : ''}
          ${item.monthCashback > 0 ? `<div class="bar-segment-cashback" style="height: ${cashbackSharePct}%;" title="Кешбэк: ${item.monthCashback.toLocaleString('ru-RU')} ₽"></div>` : ''}
        </div>
      `;
    }

    return `
      <div class="chart-bar-group ${isSelected ? 'selected' : ''}" data-index="${idx}" data-month-key="${item.monthKey}">
        <span class="chart-bar-val">${item.monthTotal > 0 ? item.monthTotal.toLocaleString('ru-RU') + '₽' : ''}</span>
        <div class="chart-bar-track-area">
          ${stackHtml}
        </div>
        <span class="chart-bar-month">${item.monthLabel}</span>
      </div>
    `;
  }).join('');

  chartContainer.innerHTML = chartHtml;

  // Навешиваем слушатели на столбцы графика (повторный тап снимает выделение!)
  const barElements = chartContainer.querySelectorAll(".chart-bar-group");
  barElements.forEach(barEl => {
    barEl.onclick = () => {
      const idx = parseInt(barEl.getAttribute("data-index"), 10);
      if (!isNaN(idx) && chartData[idx]) {
        selectChartMonthBar(barEl, chartData[idx]);
      }
    };
  });

  // Автопрокрутка вправо к свежим месяцам (если график уже видим)
  requestAnimationFrame(() => scrollAnalyticsChartToEnd());
}

// Выбор конкретного месяца при тапе по столбцу графика (снимает верхний фильтр, повторный тап — сброс)
function selectChartMonthBar(barEl, item) {
  // Повторный тап по уже выбранному месяцу — возвращаемся к активному периоду сверху
  if (state.selectedChartMonthKey === item.monthKey) {
    state.selectedChartMonthKey = null;
    document.querySelectorAll(".chart-bar-group").forEach(el => el.classList.remove("selected"));
    syncPeriodButtonsUI();
    applyPeriodAnalyticsView(state.analyticsPeriod);
    return;
  }

  state.selectedChartMonthKey = item.monthKey;

  document.querySelectorAll(".chart-bar-group").forEach(el => el.classList.remove("selected"));
  if (barEl) barEl.classList.add("selected");

  // Снимаем синее выделение со всех верхних кнопок периода
  syncPeriodButtonsUI();

  // Обновляем дашборд и разбивку по банкам под нажатый месяц
  applySelectedChartMonthView(item.monthKey);
}

// Отрисовка списка активных вкладов и накопительных счетов
function renderDepositsList() {
  const container = document.getElementById("deposits-container");
  if (!container) return;

  const activeDeposits = (state.deposits || []).filter(d => !d.archived);

  if (activeDeposits.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); padding: 24px 12px; background: rgba(255,255,255,0.02); border-radius: 14px; border: 1px dashed var(--border-color);">
        <p style="font-weight: 500;">У вас пока нет активных счетов или вкладов</p>
        <button class="btn btn-secondary" onclick="openDepositModal()" style="margin-top: 10px; font-size: 12px; padding: 6px 14px;">+ Добавить счёт</button>
      </div>
    `;
    return;
  }

  const now = new Date();
  const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthNamesShort = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"];

  const html = activeDeposits.map(d => {
    const isSavings = d.accountType === "savings" || d.calcType === "daily" || d.name.toLowerCase().includes("накопит") || !d.accountType;
    const typeLabel = isSavings ? "Накопительный счёт" : "Срочный вклад";
    const monthlyForecast = Math.round((d.amount * (d.rate / 100)) / 12);

    // Проверяем фактическую выплату за текущий месяц
    const currentPayout = Array.isArray(d.history) ? d.history.find(h => h.monthKey === currentMonthKey) : null;
    const hasActualCurrentIncome = currentPayout && Number(currentPayout.amount) >= 0;

    // История выплат (сортировка по убыванию)
    const sortedHistory = Array.isArray(d.history)
      ? [...d.history].sort((a, b) => (b.monthKey || '').localeCompare(a.monthKey || ''))
      : [];

    // Мини-блок истории начислений
    let historyPillsHtml = '';
    if (sortedHistory.length > 0) {
      historyPillsHtml = `
        <div class="deposit-history-mini">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span class="deposit-history-mini-label">История начислений:</span>
            <span style="font-size: 11px; color: var(--accent-color); cursor: pointer;" onclick="openDepositIncomeModal('${d.id}')">+ за другой месяц</span>
          </div>
          <div class="deposit-history-pills">
            ${sortedHistory.map(h => {
              const parts = (h.monthKey || '').split('-').map(Number);
              const mName = parts.length === 2 ? monthNamesShort[parts[1] - 1] : h.monthKey;
              return `
                <button type="button" class="deposit-history-pill" onclick="openDepositIncomeModal('${d.id}', '${h.monthKey}')" title="Кликните, чтобы изменить или удалить доход за ${h.monthKey}">
                  <span>${mName}:</span>
                  <strong>+${Number(h.amount).toLocaleString('ru-RU')} ₽</strong>
                  <svg viewBox="0 0 24 24" width="10" height="10" stroke="currentColor" stroke-width="2.5" fill="none" style="opacity: 0.6;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    return `
      <div class="deposit-card">
        <div class="deposit-top-row">
          <div>
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              <span class="deposit-bank-badge">${d.bank}</span>
              <span class="deposit-type-badge ${isSavings ? 'type-savings' : 'type-deposit'}">${typeLabel}</span>
            </div>
            <h3 class="deposit-title">${d.name}</h3>
          </div>
          <button class="btn-icon" onclick="openDepositModal('${d.id}')" title="Параметры счёта" style="width: 32px; height: 32px;">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
          </button>
        </div>

        <div class="deposit-stats-grid">
          <div class="deposit-stat-item deposit-balance-clickable" onclick="openDepositActionModal('${d.id}', 'balance')" title="Кликните, чтобы изменить баланс счёта">
            <span class="deposit-stat-label">Остаток на счёте</span>
            <span class="deposit-stat-value" style="display: flex; align-items: center; gap: 4px;">
              ${Number(d.amount).toLocaleString('ru-RU')} ₽
              <svg viewBox="0 0 24 24" width="11" height="11" stroke="currentColor" stroke-width="2" fill="none" style="opacity: 0.6;"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
            </span>
          </div>
          <div class="deposit-stat-item">
            <span class="deposit-stat-label">Ставка</span>
            <span class="deposit-stat-value" style="color: #30d158;">${d.rate}% годовых</span>
          </div>
          <div class="deposit-stat-item deposit-income-clickable" onclick="openDepositIncomeModal('${d.id}', '${currentMonthKey}')" title="Кликните, чтобы настроить фактический доход за этот месяц">
            <span class="deposit-stat-label">
              Доход (${monthNamesShort[now.getMonth()]}) 
              ${hasActualCurrentIncome 
                ? '<span class="badge-status-fact" title="Фактический доход зафиксирован">факт</span>' 
                : '<span class="badge-status-forecast" title="Расчётный ориентир на текущий остаток">прогноз</span>'}
            </span>
            <span class="deposit-stat-value" style="display: flex; align-items: center; gap: 6px; ${hasActualCurrentIncome ? 'color: #30d158;' : ''}">
              ${hasActualCurrentIncome 
                ? `+${Number(currentPayout.amount).toLocaleString('ru-RU')} ₽` 
                : `~${monthlyForecast.toLocaleString('ru-RU')} ₽`}
              <span class="quick-set-pill">${hasActualCurrentIncome ? 'изменить' : '+ указать'}</span>
            </span>
          </div>
          <div class="deposit-stat-item">
            <span class="deposit-stat-label">Выплата</span>
            <span class="deposit-stat-value">${d.payoutDay}-го числа</span>
          </div>
        </div>

        ${historyPillsHtml}

        <div class="deposit-card-actions">
          <button class="btn-deposit-action btn-deposit-payout" onclick="openDepositIncomeModal('${d.id}', '${currentMonthKey}')">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            ${hasActualCurrentIncome ? 'Изменить доход' : 'Указать доход'}
          </button>
          <button class="btn-deposit-action" onclick="openDepositActionModal('${d.id}', 'balance')">
            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
            ± Баланс
          </button>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

// Агрегация и нормализация банков внутри одной записи истории
function getNormalizedHistoryBanks(h) {
  const map = {};
  if (Array.isArray(h.byBank) && h.byBank.length > 0) {
    h.byBank.forEach(b => {
      const amt = Number(b && b.amount) || 0;
      if (amt > 0) {
        const name = normalizeBankName(b.bank);
        map[name] = (map[name] || 0) + amt;
      }
    });
  } else if (h.byCard && Object.keys(h.byCard).length > 0) {
    Object.values(h.byCard).forEach(c => {
      const amt = Number(c && c.amount) || 0;
      if (amt > 0) {
        const name = normalizeBankName(c.bank || c.name);
        map[name] = (map[name] || 0) + amt;
      }
    });
  } else if (h.note && Number(h.totalCashback) > 0) {
    const name = normalizeBankName(h.note);
    map[name] = Number(h.totalCashback);
  }
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

// Переключение раскрытия строки в компактной истории (accordion)
function toggleHistoryItemAccordion(id) {
  if (state.expandedHistoryIds.has(id)) {
    state.expandedHistoryIds.delete(id);
  } else {
    state.expandedHistoryIds.add(id);
  }
  renderCashbackHistoryList();
}
window.toggleHistoryItemAccordion = toggleHistoryItemAccordion;

// Отрисовка компактной истории кешбэка по месяцам (accordion + показ первых 4)
function renderCashbackHistoryList() {
  const container = document.getElementById("cashback-history-container");
  if (!container) return;

  if (!state.cashbackHistory || state.cashbackHistory.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); padding: 20px 12px; font-size: 13px;">
        История кешбэка пуста. Нажмите <strong>«+ Прошлый месяц»</strong> выше или <strong>«Завершить месяц»</strong> на главном экране.
      </div>
    `;
    return;
  }

  const sortedHistory = [...state.cashbackHistory].sort((a, b) => (b.monthKey || "").localeCompare(a.monthKey || ""));
  const COLLAPSED_LIMIT = 4;
  const visibleItems = state.historyShowAll ? sortedHistory : sortedHistory.slice(0, COLLAPSED_LIMIT);

  let html = visibleItems.map(h => {
    const isExpanded = state.expandedHistoryIds.has(h.id);
    const normalizedBanks = getNormalizedHistoryBanks(h);
    const pillsHtml = normalizedBanks
      .map(([bName, amt]) => `<span class="history-card-pill">${escapeHtml(bName)}: ${amt.toLocaleString('ru-RU')} ₽</span>`)
      .join('');

    return `
      <div class="history-item ${isExpanded ? 'expanded' : ''}">
        <div class="history-item-header" onclick="toggleHistoryItemAccordion('${h.id}')">
          <span class="history-item-month">${escapeHtml(h.label || formatMonthKeyFull(h.monthKey))}</span>
          <div class="history-item-right">
            <span class="history-item-total">+${Number(h.totalCashback || 0).toLocaleString('ru-RU')} ₽</span>
            <span class="history-chevron">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.2" fill="none"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </div>
        </div>
        <div class="history-item-body">
          ${pillsHtml ? `<div class="history-item-cards">${pillsHtml}</div>` : '<div style="font-size: 12px; color: var(--text-secondary); margin-top: 8px;">Без разбивки по банкам</div>'}
          <div class="history-item-footer">
            <button type="button" class="btn-history-edit" onclick="event.stopPropagation(); openHistoryEntryModal('${h.id}')">
              <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.2" fill="none"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              Редактировать
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (sortedHistory.length > COLLAPSED_LIMIT) {
    const toggleLabel = state.historyShowAll
      ? "Свернуть историю"
      : `Показать все (${sortedHistory.length} мес.)`;
    html += `
      <button type="button" class="btn-history-toggle-all" id="btn-history-toggle-all">${toggleLabel}</button>
    `;
  }

  container.innerHTML = html;

  const toggleAllBtn = document.getElementById("btn-history-toggle-all");
  if (toggleAllBtn) {
    toggleAllBtn.onclick = () => {
      state.historyShowAll = !state.historyShowAll;
      renderCashbackHistoryList();
    };
  }
}

// Нормализация наименования банка для единой группировки
function normalizeBankName(bankStr) {
  if (!bankStr) return "Прочие";
  const str = bankStr.trim();
  const lower = str.toLowerCase();

  if (lower.includes("мтс")) return "МТС";
  if (lower.includes("тиньк") || lower.includes("тинек") || lower.includes("т-банк") || lower.includes("т банк") || lower === "т") return "Т-Банк";
  if (lower.includes("альфа")) return "Альфа";
  if (lower.includes("яндекс")) return "Яндекс Пэй";
  if (lower.includes("сбер")) return "Сбер";
  if (lower.includes("втб")) return "ВТБ";

  return str;
}

// Отрисовка разбивки кешбэка по банкам (с учётом текущего месяца в любом периоде!)
function renderBanksBreakdown(monthKeys, period) {
  const container = document.getElementById("banks-breakdown-container");
  if (!container) return;

  const bankTotals = {};
  const currentMonthKey = getMonthKeyFromDate(new Date());

  // 1. Собираем кешбэк из истории за месяцы периода
  (state.cashbackHistory || []).forEach(h => {
    if (period === "all" || monthKeys.includes(h.monthKey)) {
      const normalized = getNormalizedHistoryBanks(h);
      if (normalized.length > 0) {
        normalized.forEach(([bName, amt]) => {
          bankTotals[bName] = (bankTotals[bName] || 0) + amt;
        });
      } else if (Number(h.totalCashback) > 0) {
        bankTotals["Прочие"] = (bankTotals["Прочие"] || 0) + Number(h.totalCashback);
      }
    }
  });

  // 2. Добавляем текущий накопленный кешбэк по активным картам, если текущий месяц входит в выбранный период/столбец
  if (period === "all" || monthKeys.includes(currentMonthKey)) {
    (state.cards || []).forEach(c => {
      const amt = Number(c.accumulated) || 0;
      if (amt > 0) {
        const bName = normalizeBankName(c.bank || c.name);
        bankTotals[bName] = (bankTotals[bName] || 0) + amt;
      }
    });
  }

  const sortedBanks = Object.entries(bankTotals).sort((a, b) => b[1] - a[1]);
  const grandTotal = sortedBanks.reduce((sum, [, amt]) => sum + amt, 0);

  if (sortedBanks.length === 0 || grandTotal <= 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); padding: 16px 12px; font-size: 13px;">
        Нет данных по банкам за этот период.
      </div>
    `;
    return;
  }

  const html = sortedBanks.map(([bankName, bankAmount]) => {
    const pct = Math.round((bankAmount / grandTotal) * 100);
    return `
      <div class="bank-breakdown-item">
        <div class="bank-breakdown-top">
          <span class="bank-breakdown-name">${escapeHtml(bankName)}</span>
          <span class="bank-breakdown-amount">+${bankAmount.toLocaleString('ru-RU')} ₽ <small style="color: var(--text-secondary); font-size: 11px; font-weight: 400;">(${pct}%)</small></span>
        </div>
        <div class="bank-breakdown-track">
          <div class="bank-breakdown-bar" style="width: ${pct}%;"></div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;
}

// Вспомогательная функция для добавления строки банка в модалку истории (iPhone-безопасная CSS-сетка)
function addHistoryBankRow(bankName = '', bankAmount = '') {
  const container = document.getElementById("history-banks-rows-container");
  if (!container) return;

  const row = document.createElement("div");
  row.className = "history-bank-row";

  row.innerHTML = `
    <input type="text" class="history-bank-name" placeholder="Банк (МТС, Т-Банк...)" value="${escapeHtml(bankName)}">
    <input type="number" class="history-bank-amount" inputmode="decimal" placeholder="Сумма ₽" value="${bankAmount}" min="0" step="any">
    <button type="button" class="btn-remove-bank-row" title="Удалить строку">&times;</button>
  `;

  const amountInput = row.querySelector(".history-bank-amount");
  amountInput.oninput = updateHistoryTotalFromRows;

  const removeBtn = row.querySelector(".btn-remove-bank-row");
  removeBtn.onclick = () => {
    row.remove();
    updateHistoryTotalFromRows();
  };

  container.appendChild(row);
}

// Автоподсчет общей суммы кешбэка из строк банков в модалке
function updateHistoryTotalFromRows() {
  const amountInputs = document.querySelectorAll("#history-banks-rows-container .history-bank-amount");
  let sum = 0;
  amountInputs.forEach(inp => {
    sum += Number(inp.value) || 0;
  });
  const totalInput = document.getElementById("history-entry-amount");
  if (totalInput && sum > 0) {
    totalInput.value = sum;
  }
}

// Открытие модалки добавления/редактирования записи кешбэка за месяц
function openHistoryEntryModal(historyId = null, prefillMonthKey = null) {
  const form = document.getElementById("history-entry-form");
  const titleEl = document.getElementById("history-entry-modal-title");
  const deleteBtn = document.getElementById("btn-delete-history-entry");
  const rowsContainer = document.getElementById("history-banks-rows-container");
  const pullBox = document.getElementById("history-pull-cards-box");
  const pullBtn = document.getElementById("btn-pull-cards-to-history");
  const pullSumEl = document.getElementById("history-pull-cards-sum");
  const resetWrap = document.getElementById("history-reset-cards-wrap");
  const resetChk = document.getElementById("history-reset-cards-checkbox");
  if (!form || !rowsContainer) return;

  form.reset();
  rowsContainer.innerHTML = "";
  document.getElementById("history-entry-id").value = "";
  if (resetWrap) resetWrap.style.display = "none";
  if (resetChk) resetChk.checked = false;

  initMonthStepper({
    monthSelectId: "history-entry-month-select",
    yearSelectId: "history-entry-year-select",
    hiddenInputId: "history-entry-month",
    prevBtnId: "history-month-step-prev",
    nextBtnId: "history-month-step-next",
    onChange: (mk) => {
      if (titleEl) {
        const isEditing = Boolean(document.getElementById("history-entry-id")?.value);
        titleEl.textContent = `${isEditing ? 'Редактировать' : 'Кешбэк'} — ${formatMonthKeyFull(mk)}`;
      }
    }
  });

  if (historyId) {
    const entry = state.cashbackHistory.find(h => h.id === historyId);
    if (entry) {
      document.getElementById("history-entry-id").value = entry.id;
      setMonthStepperValue(
        { monthSelectId: "history-entry-month-select", yearSelectId: "history-entry-year-select", hiddenInputId: "history-entry-month" },
        entry.monthKey || getMonthKeyFromDate(new Date())
      );
      document.getElementById("history-entry-amount").value = entry.totalCashback || 0;

      const normalized = getNormalizedHistoryBanks(entry);
      if (normalized.length > 0) {
        normalized.forEach(([bName, amt]) => addHistoryBankRow(bName, amt));
      } else {
        addHistoryBankRow("", entry.totalCashback || "");
      }

      if (titleEl) titleEl.textContent = `Редактировать — ${entry.label || formatMonthKeyFull(entry.monthKey)}`;
      if (deleteBtn) deleteBtn.style.display = "block";
      if (pullBox) pullBox.style.display = "none";
    }
  } else {
    // По умолчанию прошлый месяц (или конкретный переданный месяц)
    const now = new Date();
    const prevMonthKey = prefillMonthKey || getMonthKeyFromDate(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    setMonthStepperValue(
      { monthSelectId: "history-entry-month-select", yearSelectId: "history-entry-year-select", hiddenInputId: "history-entry-month" },
      prevMonthKey
    );

    // Если на картах сейчас есть накопленный кешбэк, предлагаем подтянуть его в 1 тап
    const cardsAccSum = (state.cards || []).reduce((sum, c) => sum + (Number(c.accumulated) || 0), 0);
    if (pullBox && pullBtn && pullSumEl && cardsAccSum > 0) {
      pullSumEl.textContent = `+${cardsAccSum.toLocaleString('ru-RU')} ₽`;
      pullBox.style.display = "block";
      pullBtn.onclick = () => {
        const bankTotals = {};
        state.cards.forEach(c => {
          const amt = Number(c.accumulated) || 0;
          if (amt > 0) {
            const bName = normalizeBankName(c.bank || c.name);
            bankTotals[bName] = (bankTotals[bName] || 0) + amt;
          }
        });
        rowsContainer.innerHTML = "";
        Object.entries(bankTotals).forEach(([bName, amt]) => addHistoryBankRow(bName, amt));
        updateHistoryTotalFromRows();
        if (resetWrap) resetWrap.style.display = "flex";
        if (resetChk) resetChk.checked = true;
      };
    } else if (pullBox) {
      pullBox.style.display = "none";
    }

    // Предзаполняем уникальные банки пользователя для удобства
    const uniqueBanks = [...new Set(state.cards.map(c => normalizeBankName(c.bank || c.name)).filter(Boolean))];
    if (uniqueBanks.length > 0) {
      uniqueBanks.forEach(b => addHistoryBankRow(b, ""));
    } else {
      addHistoryBankRow("", "");
    }

    if (titleEl) titleEl.textContent = `Кешбэк — ${formatMonthKeyFull(prevMonthKey)}`;
    if (deleteBtn) deleteBtn.style.display = "none";
  }

  openModal("history-entry-modal");
}

// Сохранение записи кешбэка за месяц
function saveHistoryEntry(e) {
  if (e) e.preventDefault();

  const id = document.getElementById("history-entry-id").value;
  const monthKey = document.getElementById("history-entry-month").value; // "YYYY-MM"
  const manualTotal = Number(document.getElementById("history-entry-amount").value) || 0;

  if (!monthKey) return;

  const rows = document.querySelectorAll("#history-banks-rows-container .history-bank-row");
  const mergedBankMap = {};
  let rowsSum = 0;

  rows.forEach(r => {
    const bankInput = r.querySelector(".history-bank-name");
    const amountInput = r.querySelector(".history-bank-amount");
    const bankName = bankInput ? bankInput.value.trim() : "";
    const bankAmt = amountInput ? (Number(amountInput.value) || 0) : 0;

    if (bankAmt > 0) {
      const normName = normalizeBankName(bankName || "Банк");
      mergedBankMap[normName] = (mergedBankMap[normName] || 0) + bankAmt;
      rowsSum += bankAmt;
    }
  });

  const byBank = Object.entries(mergedBankMap).map(([bank, amount]) => ({ bank, amount }));
  const totalCashback = rowsSum > 0 ? rowsSum : manualTotal;
  const label = formatMonthKeyFull(monthKey);

  const byCardObj = {};
  byBank.forEach((item, i) => {
    byCardObj[`b_${i}`] = { name: item.bank, bank: item.bank, amount: item.amount };
  });

  if (id) {
    const entry = state.cashbackHistory.find(h => h.id === id);
    if (entry) {
      entry.monthKey = monthKey;
      entry.label = label;
      entry.totalCashback = totalCashback;
      entry.byBank = byBank;
      entry.byCard = byCardObj;
      entry.timestamp = Date.now();
    }
  } else {
    const existingIdx = state.cashbackHistory.findIndex(h => h.monthKey === monthKey);
    if (existingIdx >= 0) {
      state.cashbackHistory[existingIdx].totalCashback = totalCashback;
      state.cashbackHistory[existingIdx].label = label;
      state.cashbackHistory[existingIdx].byBank = byBank;
      state.cashbackHistory[existingIdx].byCard = byCardObj;
      state.cashbackHistory[existingIdx].timestamp = Date.now();
    } else {
      state.cashbackHistory.push({
        id: Date.now().toString(),
        monthKey,
        label,
        totalCashback,
        byBank,
        byCard: byCardObj,
        timestamp: Date.now()
      });
    }

    // Если пользователь нажал "Подтянуть с карт" и оставил галочку обнуления
    const resetWrap = document.getElementById("history-reset-cards-wrap");
    const resetChk = document.getElementById("history-reset-cards-checkbox");
    if (resetWrap && resetWrap.style.display !== "none" && resetChk && resetChk.checked) {
      state.cards.forEach(c => { c.accumulated = 0; });
      saveState("cashback_cards", JSON.stringify(state.cards));
      renderCards();
      updateMonthTitle();
    }
  }

  // Сортировка истории по убыванию даты
  state.cashbackHistory.sort((a, b) => (b.monthKey || "").localeCompare(a.monthKey || ""));

  saveState("cashback_history", JSON.stringify(state.cashbackHistory));
  closeModal("history-entry-modal");
  renderAnalytics();
  showCopyNotification(`Сохранено в историю: ${label}`);
}

// Удаление записи кешбэка за прошлый месяц
function deleteHistoryEntry() {
  const id = document.getElementById("history-entry-id").value;
  if (!id) return;

  if (confirm("Вы уверены, что хотите удалить эту запись из истории кешбэка?")) {
    state.cashbackHistory = state.cashbackHistory.filter(h => h.id !== id);
    saveState("cashback_history", JSON.stringify(state.cashbackHistory));
    closeModal("history-entry-modal");
    renderAnalytics();
  }
}

// Слушатели событий аналитики
function setupAnalyticsEventListeners() {
  // Кнопка открытия модалки завершения месяца
  const openCloseMonthBtn = document.getElementById("btn-open-close-month-modal");
  if (openCloseMonthBtn) {
    openCloseMonthBtn.onclick = openCloseMonthModal;
  }

  // Подтверждение завершения месяца
  const confirmCloseMonthBtn = document.getElementById("btn-confirm-close-month");
  if (confirmCloseMonthBtn) {
    confirmCloseMonthBtn.onclick = confirmCloseMonth;
  }

  // Закрытие модалки месяца
  const closeMonthCloseBtn = document.getElementById("btn-close-month-modal");
  if (closeMonthCloseBtn) {
    closeMonthCloseBtn.onclick = () => closeModal("close-month-modal");
  }

  // Кнопка добавления кешбэка за прошлый месяц
  const addHistoryBtn = document.getElementById("btn-add-history-entry");
  if (addHistoryBtn) {
    addHistoryBtn.onclick = () => openHistoryEntryModal();
  }

  // Кнопка добавления строки банка в форме истории
  const addBankRowBtn = document.getElementById("btn-add-history-bank-row");
  if (addBankRowBtn) {
    addBankRowBtn.onclick = () => addHistoryBankRow();
  }

  // Модалка ручного внесения истории кешбэка
  const closeHistoryModalBtn = document.getElementById("btn-close-history-entry-modal");
  if (closeHistoryModalBtn) {
    closeHistoryModalBtn.onclick = () => closeModal("history-entry-modal");
  }

  const historyForm = document.getElementById("history-entry-form");
  if (historyForm) {
    historyForm.onsubmit = saveHistoryEntry;
  }

  const deleteHistoryBtn = document.getElementById("btn-delete-history-entry");
  if (deleteHistoryBtn) {
    deleteHistoryBtn.onclick = deleteHistoryEntry;
  }

  // Переключение подвкладок Аналитики (Обзор / Вклады / История)
  document.querySelectorAll(".analytics-subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      switchAnalyticsSubTab(btn.getAttribute("data-subtab"));
    });
  });

  // Переключение периода аналитики (снимает выделение отдельного месяца!)
  document.querySelectorAll(".period-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedChartMonthKey = null;
      state.analyticsPeriod = btn.getAttribute("data-period");
      renderAnalytics();
    });
  });

  // Инициализация настроек напоминаний и календаря
  initNotificationSettingsUI();

  // Кнопки добавить вклад
  const addDepositHeaderBtn = document.getElementById("btn-add-deposit-header");
  const addDepositLinkBtn = document.getElementById("btn-add-deposit-link");
  if (addDepositHeaderBtn) addDepositHeaderBtn.onclick = () => openDepositModal();
  if (addDepositLinkBtn) addDepositLinkBtn.onclick = () => openDepositModal();

  // Модалка вклада
  const closeDepositBtn = document.getElementById("btn-close-deposit-modal");
  if (closeDepositBtn) closeDepositBtn.onclick = () => closeModal("deposit-modal");

  const depositForm = document.getElementById("deposit-form");
  if (depositForm) depositForm.onsubmit = saveDeposit;

  const deleteDepositBtn = document.getElementById("btn-delete-deposit");
  if (deleteDepositBtn) deleteDepositBtn.onclick = deleteDeposit;

  // Модалка действия с вкладом (выплата / баланс)
  const closeDepositActionBtn = document.getElementById("btn-close-deposit-action-modal");
  if (closeDepositActionBtn) closeDepositActionBtn.onclick = () => closeModal("deposit-action-modal");

  const depositActionForm = document.getElementById("deposit-action-form");
  if (depositActionForm) depositActionForm.onsubmit = saveDepositAction;

  const deletePayoutBtn = document.getElementById("btn-delete-deposit-payout");
  if (deletePayoutBtn) deletePayoutBtn.onclick = deleteDepositPayout;
}

// Инициализация при загрузке страницы
window.onload = () => {
  initApp();
  
  // Автозагрузка данных из облака при наличии ключа
  const storedKey = localStorage.getItem("sync_key");
  if (storedKey) {
    updateSyncIndicator("synced");
    pullDataFromCloud(storedKey)
      .then(() => checkAndNotifyUpcomingSubscriptions(false))
      .catch(err => {
        console.error("Ошибка автозагрузки при запуске:", err);
        updateSyncIndicator("error");
      });
  } else {
    updateSyncIndicator("disconnected");
    checkAndNotifyUpcomingSubscriptions(false);
  }
  
  // Автоматическое управление Service Worker (выключен на localhost для разработки, включен в сети)
  if ('serviceWorker' in navigator) {
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1' || 
                    window.location.protocol === 'file:';
                    
    if (isLocal) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        for (let registration of registrations) {
          registration.unregister().then(() => {
            console.log('Service Worker временно отключен на локальном хосте для разработки');
          });
        }
      });
    } else {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Service Worker успешно зарегистрирован!', reg.scope))
        .catch(err => console.error('Ошибка регистрации Service Worker:', err));
    }
  }
};
