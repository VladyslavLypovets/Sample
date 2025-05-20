const exceptionAddressTypes = [
    {
        "id": 1,
        "name": "смт"
    },
    {
        "id": 2,
        "name": "с."
    },
    {
        "id": 3,
        "name": "с-ще"
    },
    {
        "id": 4,
        "name": "вул."
    },
    {
        "id": 5,
        "name": "пл."
    },
    {
        "id": 6,
        "name": "ал."
    },
    {
        "id": 7,
        "name": "обл."
    },
]
const cities = [
    {
    "id": 1,
    "genitiveCityName": "Києва",
    "nominativeCityName": "Київ"
    },
    {
    "id": 2,
    "genitiveCityName": "Харкова",
    "nominativeCityName": "Харків"
    },
    {
    "id": 3,
    "genitiveCityName": "Дніпра",
    "nominativeCityName": "Дніпро"
    },
    {
    "id": 4,
    "genitiveCityName": "Одеси",
    "nominativeCityName": "Одеса"
    },
    {
    "id": 5,
    "genitiveCityName": "Донецька",
    "nominativeCityName": "Донецьк"
    },
    {
    "id": 6,
    "genitiveCityName": "Запоріжжя",
    "nominativeCityName": "Запоріжжя"
    },
    {
    "id": 7,
    "genitiveCityName": "Львова",
    "nominativeCityName": "Львів"
    },
    {
    "id": 8,
    "genitiveCityName": "Кривого Рогу",
    "nominativeCityName": "Кривий Ріг"
    },
    {
    "id": 9,
    "genitiveCityName": "Миколаєва",
    "nominativeCityName": "Миколаїв"
    },
    {
    "id": 10,
    "genitiveCityName": "Маріуполя",
    "nominativeCityName": "Маріуполь"
    },
    {
    "id": 11,
    "genitiveCityName": "Луганська",
    "nominativeCityName": "Луганськ"
    },
    {
    "id": 12,
    "genitiveCityName": "Макіївки",
    "nominativeCityName": "Макіївка"
    },
    {
    "id": 13,
    "genitiveCityName": "Вінниці",
    "nominativeCityName": "Вінниця"
    },
    {
    "id": 14,
    "genitiveCityName": "Сімферополя",
    "nominativeCityName": "Сімферополь"
    },
    {
    "id": 15,
    "genitiveCityName": "Севастополя",
    "nominativeCityName": "Севастополь"
    },
    {
    "id": 16,
    "genitiveCityName": "Херсона",
    "nominativeCityName": "Херсон"
    },
    {
    "id": 17,
    "genitiveCityName": "Полтави",
    "nominativeCityName": "Полтава"
    },
    {
    "id": 18,
    "genitiveCityName": "Чернігова",
    "nominativeCityName": "Чернігів"
    },
    {
    "id": 19,
    "genitiveCityName": "Черкас",
    "nominativeCityName": "Черкаси"
    },
    {
    "id": 20,
    "genitiveCityName": "Сум",
    "nominativeCityName": "Суми"
    },
    {
    "id": 21,
    "genitiveCityName": "Горлівки",
    "nominativeCityName": "Горлівка"
    },
    {
    "id": 22,
    "genitiveCityName": "Хмельницького",
    "nominativeCityName": "Хмельницький"
    },
    {
    "id": 23,
    "genitiveCityName": "Житомира",
    "nominativeCityName": "Житомир"
    },
    {
    "id": 24,
    "genitiveCityName": "Кам'янського",
    "nominativeCityName": "Кам'янське"
    },
    {
    "id": 25,
    "genitiveCityName": "Кропивницького",
    "nominativeCityName": "Кропивницький"
    },
    {
    "id": 26,
    "genitiveCityName": "Рівного",
    "nominativeCityName": "Рівне"
    },
    {
    "id": 27,
    "genitiveCityName": "Чернівців",
    "nominativeCityName": "Чернівці"
    },
    {
    "id": 28,
    "genitiveCityName": "Кременчука",
    "nominativeCityName": "Кременчук"
    },
    {
    "id": 29,
    "genitiveCityName": "Тернополя",
    "nominativeCityName": "Тернопіль"
    },
    {
    "id": 30,
    "genitiveCityName": "Івано-Франківськ",
    "nominativeCityName": "Івано-Франківськ"
    },
    {
    "id": 31,
    "genitiveCityName": "Луцька",
    "nominativeCityName": "Луцьк"
    },
    {
    "id": 32,
    "genitiveCityName": "Білої Церкви",
    "nominativeCityName": "Біла Церква"
    },
    {
    "id": 33,
    "genitiveCityName": "Краматорська",
    "nominativeCityName": "Краматорськ"
    },
    {
    "id": 34,
    "genitiveCityName": "Мелітополя",
    "nominativeCityName": "Мелітополь"
    },
    {
    "id": 35,
    "genitiveCityName": "Керчі",
    "nominativeCityName": "Керч"
    },
    {
    "id": 36,
    "genitiveCityName": "Нікополя",
    "nominativeCityName": "Нікополь"
    },
    {
    "id": 37,
    "genitiveCityName": "Слов'янська",
    "nominativeCityName": "Слов'янськ"
    },
    {
    "id": 38,
    "genitiveCityName": "Бердянська",
    "nominativeCityName": "Бердянськ"
    },
    {
    "id": 39,
    "genitiveCityName": "Сіверськодонецька",
    "nominativeCityName": "Сіверськодонецьк"
    },
    {
    "id": 40,
    "genitiveCityName": "Алчевська",
    "nominativeCityName": "Алчевськ"
    },
    {
    "id": 41,
    "genitiveCityName": "Павлограда",
    "nominativeCityName": "Павлоград"
    },
    {
    "id": 42,
    "genitiveCityName": "Ужгорода",
    "nominativeCityName": "Ужгород"
    },
    {
    "id": 43,
    "genitiveCityName": "Лисичанська",
    "nominativeCityName": "Лисичанськ"
    },
    {
    "id": 44,
    "genitiveCityName": "Євпаторії",
    "nominativeCityName": "Євпаторія"
    },
    {
    "id": 45,
    "genitiveCityName": "Єнакієвого",
    "nominativeCityName": "Єнакієве"
    },
    // {
    // "id": 46,
    // "genitiveCityName": "Кам'янця-Подільського",
    // "nominativeCityName": "Кам'янець-Подільський"
    // },
    {
    "id": 47,
    "genitiveCityName": "Костянтинівки",
    "nominativeCityName": "Костянтинівка"
    },
    {
    "id": 48,
    "genitiveCityName": "Хрустального",
    "nominativeCityName": "Хрустальний"
    },
    {
    "id": 49,
    "genitiveCityName": "Олександрії",
    "nominativeCityName": "Олександрія"
    },
    {
    "id": 50,
    "genitiveCityName": "Конотопа",
    "nominativeCityName": "Конотоп"
    },
    {
    "id": 51,
    "genitiveCityName": "Кадіївки",
    "nominativeCityName": "Кадіївка"
    },
    {
    "id": 52,
    "genitiveCityName": "Умані",
    "nominativeCityName": "Умань"
    },
    {
    "id": 53,
    "genitiveCityName": "Бердичева",
    "nominativeCityName": "Бердичів"
    },
    {
    "id": 54,
    "genitiveCityName": "Шостки",
    "nominativeCityName": "Шостка"
    },
    {
    "id": 55,
    "genitiveCityName": "Броварів",
    "nominativeCityName": "Бровари"
    },
    {
    "id": 56,
    "genitiveCityName": "Ізмаїла",
    "nominativeCityName": "Ізмаїл"
    },
    {
    "id": 57,
    "genitiveCityName": "Бахмута",
    "nominativeCityName": "Бахмут"
    },
    {
    "id": 58,
    "genitiveCityName": "Мукачева",
    "nominativeCityName": "Мукачево"
    },
    {
    "id": 59,
    "genitiveCityName": "Ялти",
    "nominativeCityName": "Ялта"
    },
    {
    "id": 60,
    "genitiveCityName": "Дрогобича",
    "nominativeCityName": "Дрогобич"
    },
    {
    "id": 61,
    "genitiveCityName": "Ніжина",
    "nominativeCityName": "Ніжин"
    },
    {
    "id": 62,
    "genitiveCityName": "Феодосії",
    "nominativeCityName": "Феодосія"
    },
    {
    "id": 63,
    "genitiveCityName": "Довжанська",
    "nominativeCityName": "Довжанськ"
    },
    {
    "id": 64,
    "genitiveCityName": "Самара",
    "nominativeCityName": "Самар"
    },
    {
    "id": 65,
    "genitiveCityName": "Чистякового",
    "nominativeCityName": "Чистякове"
    },
    {
    "id": 66,
    "genitiveCityName": "Шептицького",
    "nominativeCityName": "Шептицький"
    },
    {
    "id": 67,
    "genitiveCityName": "Первомайська",
    "nominativeCityName": "Первомайськ"
    },
    {
    "id": 68,
    "genitiveCityName": "Сміли",
    "nominativeCityName": "Сміла"
    },
    {
    "id": 69,
    "genitiveCityName": "Покровська",
    "nominativeCityName": "Покровськ"
    },
    {
    "id": 70,
    "genitiveCityName": "Калуша",
    "nominativeCityName": "Калуш"
    },
    {
    "id": 71,
    "genitiveCityName": "Коростеня",
    "nominativeCityName": "Коростень"
    },
    {
    "id": 72,
    "genitiveCityName": "Ковеля",
    "nominativeCityName": "Ковель"
    },
    {
    "id": 73,
    "genitiveCityName": "Рубіжного",
    "nominativeCityName": "Рубіжне"
    },
    {
    "id": 74,
    "genitiveCityName": "Прилук",
    "nominativeCityName": "Прилуки"
    },
    {
    "id": 75,
    "genitiveCityName": "Дружківки",
    "nominativeCityName": "Дружківка"
    },
    {
    "id": 76,
    "genitiveCityName": "Харцизька",
    "nominativeCityName": "Харцизьк"
    },
    {
    "id": 77,
    "genitiveCityName": "Лозової",
    "nominativeCityName": "Лозова"
    },
    {
    "id": 78,
    "genitiveCityName": "Антрацита",
    "nominativeCityName": "Антрацит"
    },
    {
    "id": 79,
    "genitiveCityName": "Стрия",
    "nominativeCityName": "Стрий"
    },
    {
    "id": 80,
    "genitiveCityName": "Коломиї",
    "nominativeCityName": "Коломия"
    },
    {
    "id": 81,
    "genitiveCityName": "Шахтарська",
    "nominativeCityName": "Шахтарськ"
    },
    {
    "id": 82,
    "genitiveCityName": "Сніжного",
    "nominativeCityName": "Сніжне"
    },
    {
    "id": 83,
    "genitiveCityName": "Звягеля",
    "nominativeCityName": "Звягель"
    },
    {
    "id": 84,
    "genitiveCityName": "Енергодара",
    "nominativeCityName": "Енергодар"
    },
    {
    "id": 85,
    "genitiveCityName": "Ізюма",
    "nominativeCityName": "Ізюм"
    },
    {
    "id": 86,
    "genitiveCityName": "Мирнограда",
    "nominativeCityName": "Мирноград"
    },
    {
    "id": 87,
    "genitiveCityName": "Брянки",
    "nominativeCityName": "Брянка"
    },
    {
    "id": 88,
    "genitiveCityName": "Чорноморська",
    "nominativeCityName": "Чорноморськ"
    },
    {
    "id": 89,
    "genitiveCityName": "Борисполя",
    "nominativeCityName": "Бориспіль"
    },
    {
    "id": 90,
    "genitiveCityName": "Нововолинська",
    "nominativeCityName": "Нововолинськ"
    },
    {
    "id": 91,
    "genitiveCityName": "Ровеньків",
    "nominativeCityName": "Ровеньки"
    },
    {
    "id": 92,
    "genitiveCityName": "Жовтих Вод",
    "nominativeCityName": "Жовті Води"
    },
    {
    "id": 93,
    "genitiveCityName": "Лубен",
    "nominativeCityName": "Лубни"
    },
    {
    "id": 94,
    "genitiveCityName": "Нової Каховки",
    "nominativeCityName": "Нова Каховка"
    },
    {
    "id": 95,
    "genitiveCityName": "Фастова",
    "nominativeCityName": "Фастів"
    },
    // {
    // "id": 96,
    // "genitiveCityName": "Білгорода-Дністровського",
    // "nominativeCityName": "Білгород-Дністровський"
    // },
    {
    "id": 97,
    "genitiveCityName": "Горішніх Плавнів",
    "nominativeCityName": "Горішні Плавні"
    },
    {
    "id": 98,
    "genitiveCityName": "Сорокиного",
    "nominativeCityName": "Сорокине"
    },
    {
    "id": 99,
    "genitiveCityName": "Ромен",
    "nominativeCityName": "Ромни"
    },
    {
    "id": 100,
    "genitiveCityName": "Охтирки",
    "nominativeCityName": "Охтирка"
    },
    { "id": 101, "genitiveCityName": "Світловодська", "nominativeCityName": "Світловодськ" },
  { "id": 102, "genitiveCityName": "Марганця", "nominativeCityName": "Марганець" },
  { "id": 103, "genitiveCityName": "Шепетівки", "nominativeCityName": "Шепетівка" },
  { "id": 104, "genitiveCityName": "Покрова", "nominativeCityName": "Покров" },
  { "id": 105, "genitiveCityName": "Торецька", "nominativeCityName": "Торецьк" },
  { "id": 106, "genitiveCityName": "Джанкоя", "nominativeCityName": "Джанкой" },
  { "id": 107, "genitiveCityName": "Сокологірська", "nominativeCityName": "Сокологірськ" },
  { "id": 108, "genitiveCityName": "Миргорода", "nominativeCityName": "Миргород" },
  { "id": 109, "genitiveCityName": "Вознесенська", "nominativeCityName": "Вознесенськ" },
  { "id": 110, "genitiveCityName": "Подільська", "nominativeCityName": "Подільськ" },
  { "id": 111, "genitiveCityName": "Ірпеня", "nominativeCityName": "Ірпінь" },
  { "id": 112, "genitiveCityName": "Василькова", "nominativeCityName": "Васильків" },
  { "id": 113, "genitiveCityName": "Дубна", "nominativeCityName": "Дубно" },
  { "id": 114, "genitiveCityName": "Вараша", "nominativeCityName": "Вараш" },
  { "id": 115, "genitiveCityName": "Володимира", "nominativeCityName": "Володимир" },
  { "id": 116, "genitiveCityName": "Каховки", "nominativeCityName": "Каховка" },
  { "id": 117, "genitiveCityName": "Південноукраїнська", "nominativeCityName": "Південноукраїнськ" },
  { "id": 118, "genitiveCityName": "Борислава", "nominativeCityName": "Борислав" },
  { "id": 119, "genitiveCityName": "Ясинуватої", "nominativeCityName": "Ясинувата" },
  { "id": 120, "genitiveCityName": "Жмеринки", "nominativeCityName": "Жмеринка" },
  { "id": 121, "genitiveCityName": "Авдіївки", "nominativeCityName": "Авдіївка" },
  { "id": 122, "genitiveCityName": "Чугуєва", "nominativeCityName": "Чугуїв" },
  { "id": 123, "genitiveCityName": "Самбора", "nominativeCityName": "Самбір" },
  { "id": 124, "genitiveCityName": "Токмака", "nominativeCityName": "Токмак" },
  { "id": 125, "genitiveCityName": "Боярки", "nominativeCityName": "Боярка" },
  { "id": 126, "genitiveCityName": "Глухова", "nominativeCityName": "Глухів" },
  { "id": 127, "genitiveCityName": "Добропілля", "nominativeCityName": "Добропілля" },
  { "id": 128, "genitiveCityName": "Старокостянтинова", "nominativeCityName": "Старокостянтинів" },
  { "id": 129, "genitiveCityName": "Голубівки", "nominativeCityName": "Голубівка" },
  { "id": 130, "genitiveCityName": "Вишневого", "nominativeCityName": "Вишневе" },
  { "id": 131, "genitiveCityName": "Нетішина", "nominativeCityName": "Нетішин" },
  { "id": 132, "genitiveCityName": "Славути", "nominativeCityName": "Славута" },
//   { "id": 133, "genitiveCityName": "Могилева-Подільського", "nominativeCityName": "Могилів-Подільський" },
  { "id": 134, "genitiveCityName": "Обухова", "nominativeCityName": "Обухів" },
  { "id": 135, "genitiveCityName": "Златополя", "nominativeCityName": "Златопіль" },
  { "id": 136, "genitiveCityName": "Куп'янська", "nominativeCityName": "Куп'янськ" },
  { "id": 137, "genitiveCityName": "Балаклії", "nominativeCityName": "Балаклія" },
  { "id": 138, "genitiveCityName": "Синельникового", "nominativeCityName": "Синельникове" },
  { "id": 139, "genitiveCityName": "Переяслава", "nominativeCityName": "Переяслав" },
  { "id": 140, "genitiveCityName": "Алушти", "nominativeCityName": "Алушта" },
  { "id": 141, "genitiveCityName": "Трускавця", "nominativeCityName": "Трускавець" },
  { "id": 142, "genitiveCityName": "Яних Піл", "nominativeCityName": "Яни Капу" },
  { "id": 143, "genitiveCityName": "Хрестівки", "nominativeCityName": "Хрестівка" },
  { "id": 144, "genitiveCityName": "Костополя", "nominativeCityName": "Костопіль" },
  { "id": 145, "genitiveCityName": "Дебальцевого", "nominativeCityName": "Дебальцеве" },
  { "id": 146, "genitiveCityName": "Перевальська", "nominativeCityName": "Перевальськ" },
  { "id": 147, "genitiveCityName": "Сак", "nominativeCityName": "Саки" },
  { "id": 148, "genitiveCityName": "Знам'янки", "nominativeCityName": "Знам'янка" },
  { "id": 149, "genitiveCityName": "Тернівки", "nominativeCityName": "Тернівка" },
  { "id": 150, "genitiveCityName": "Шахтарського", "nominativeCityName": "Шахтарське" },
  { "id": 151, "genitiveCityName": "Хуста", "nominativeCityName": "Хуст" },
  { "id": 152, "genitiveCityName": "Чорткова", "nominativeCityName": "Чортків" },
  { "id": 153, "genitiveCityName": "Лебедина", "nominativeCityName": "Лебедин" },
  { "id": 154, "genitiveCityName": "Золотоноші", "nominativeCityName": "Золотоноша" },
  { "id": 155, "genitiveCityName": "Бучі", "nominativeCityName": "Буча" },
  { "id": 156, "genitiveCityName": "Нового Роздолу", "nominativeCityName": "Новий Розділ" },
  { "id": 157, "genitiveCityName": "Лимана", "nominativeCityName": "Лиман" },
  { "id": 158, "genitiveCityName": "Сарн", "nominativeCityName": "Сарни" },
  { "id": 159, "genitiveCityName": "Малина", "nominativeCityName": "Малин" },
  { "id": 160, "genitiveCityName": "Хмільника", "nominativeCityName": "Хмільник" },
  { "id": 161, "genitiveCityName": "Бахчисарая", "nominativeCityName": "Бахчисарай" },
  { "id": 162, "genitiveCityName": "Селидового", "nominativeCityName": "Селидове" },
  { "id": 163, "genitiveCityName": "Берегового", "nominativeCityName": "Берегове" },
  { "id": 164, "genitiveCityName": "Канева", "nominativeCityName": "Канів" },
  { "id": 165, "genitiveCityName": "Козятина", "nominativeCityName": "Козятин" },
  { "id": 166, "genitiveCityName": "Новояворівська", "nominativeCityName": "Новояворівськ" },
  { "id": 167, "genitiveCityName": "Коростишева", "nominativeCityName": "Коростишів" },
  { "id": 168, "genitiveCityName": "Попасної", "nominativeCityName": "Попасна" },
  { "id": 169, "genitiveCityName": "Виноградова", "nominativeCityName": "Виноградів" },
  { "id": 170, "genitiveCityName": "Гайсина", "nominativeCityName": "Гайсин" },
  { "id": 171, "genitiveCityName": "Отаманівки", "nominativeCityName": "Отаманівка" },
  { "id": 172, "genitiveCityName": "Кролевця", "nominativeCityName": "Кролевець" },
  { "id": 173, "genitiveCityName": "Мерефи", "nominativeCityName": "Мерефа" },
  { "id": 174, "genitiveCityName": "Волновахи", "nominativeCityName": "Волноваха" },
  { "id": 175, "genitiveCityName": "Здолбунова", "nominativeCityName": "Здолбунів" },
  { "id": 176, "genitiveCityName": "Кремінної", "nominativeCityName": "Кремінна" },
  { "id": 177, "genitiveCityName": "Славутича", "nominativeCityName": "Славутич" },
  { "id": 178, "genitiveCityName": "Докучаєвська", "nominativeCityName": "Докучаєвськ" },
  { "id": 179, "genitiveCityName": "Люботина", "nominativeCityName": "Люботин" },
  { "id": 180, "genitiveCityName": "Олешок", "nominativeCityName": "Олешки" },
  { "id": 181, "genitiveCityName": "Південного", "nominativeCityName": "Південне" },
  { "id": 182, "genitiveCityName": "Армянська", "nominativeCityName": "Армянськ" },
  { "id": 183, "genitiveCityName": "Вільногірська", "nominativeCityName": "Вільногірськ" },
  { "id": 184, "genitiveCityName": "Яготина", "nominativeCityName": "Яготин" },
  { "id": 185, "genitiveCityName": "Суходільська", "nominativeCityName": "Суходільськ" },
  { "id": 186, "genitiveCityName": "Золочева", "nominativeCityName": "Золочів" },
  { "id": 187, "genitiveCityName": "Тростянця", "nominativeCityName": "Тростянець" },
  { "id": 188, "genitiveCityName": "Бродів", "nominativeCityName": "Броди" },
  { "id": 189, "genitiveCityName": "Полонного", "nominativeCityName": "Полонне" },
  { "id": 190, "genitiveCityName": "Вишгорода", "nominativeCityName": "Вишгород" },
  { "id": 191, "genitiveCityName": "Гадяча", "nominativeCityName": "Гадяч" },
  { "id": 192, "genitiveCityName": "Берестина", "nominativeCityName": "Берестин" },
  { "id": 193, "genitiveCityName": "Кілії", "nominativeCityName": "Кілія" },
  { "id": 194, "genitiveCityName": "Старобільська", "nominativeCityName": "Старобільськ" },
  { "id": 195, "genitiveCityName": "Ладижина", "nominativeCityName": "Ладижин" },
  { "id": 196, "genitiveCityName": "Пологів", "nominativeCityName": "Пологи" },
  { "id": 197, "genitiveCityName": "Амвросіївки", "nominativeCityName": "Амвросіївка" },
  { "id": 198, "genitiveCityName": "Кременця", "nominativeCityName": "Кременець" },
  { "id": 199, "genitiveCityName": "Генічеська", "nominativeCityName": "Генічеськ" },
  { "id": 200, "genitiveCityName": "Сокаля", "nominativeCityName": "Сокаль" },
  { "id": 201, "genitiveCityName": "Курахового", "nominativeCityName": "Курахове" },
  { "id": 202, "genitiveCityName": "Дніпрорудного", "nominativeCityName": "Дніпрорудне" },
  { "id": 203, "genitiveCityName": "Волочиська", "nominativeCityName": "Волочиськ" },
  { "id": 204, "genitiveCityName": "Надвірної", "nominativeCityName": "Надвірна" },
  { "id": 205, "genitiveCityName": "Долини", "nominativeCityName": "Долина" },
  { "id": 206, "genitiveCityName": "Стебника", "nominativeCityName": "Стебник" },
  { "id": 207, "genitiveCityName": "Вовчанська", "nominativeCityName": "Вовчанськ" },
  { "id": 208, "genitiveCityName": "Красилова", "nominativeCityName": "Красилів" },
  { "id": 209, "genitiveCityName": "П'ятихаток", "nominativeCityName": "П'ятихатки" },
  { "id": 210, "genitiveCityName": "Реній", "nominativeCityName": "Рені" },
  { "id": 211, "genitiveCityName": "Бахмача", "nominativeCityName": "Бахмач" },
  { "id": 212, "genitiveCityName": "Дергачів", "nominativeCityName": "Дергачі" },
  { "id": 213, "genitiveCityName": "Багачевого", "nominativeCityName": "Багачеве" },
  { "id": 214, "genitiveCityName": "Калинівки", "nominativeCityName": "Калинівка" },
  { "id": 215, "genitiveCityName": "Балти", "nominativeCityName": "Балта" },
  { "id": 216, "genitiveCityName": "Звенигородки", "nominativeCityName": "Звенигородка" },
  { "id": 217, "genitiveCityName": "Зугреса", "nominativeCityName": "Зугрес" },
  { "id": 218, "genitiveCityName": "Скадовська", "nominativeCityName": "Скадовськ" },
  { "id": 219, "genitiveCityName": "Сватова", "nominativeCityName": "Сватове" },
  { "id": 220, "genitiveCityName": "Шполи", "nominativeCityName": "Шпола" },
  { "id": 221, "genitiveCityName": "Новоукраїнки", "nominativeCityName": "Новоукраїнка" },
  { "id": 222, "genitiveCityName": "Корсуня-Шевченківського", "nominativeCityName": "Корсунь-Шевченківський" },
  { "id": 223, "genitiveCityName": "Лутугиного", "nominativeCityName": "Лутугине" },
  { "id": 224, "genitiveCityName": "Білогірська", "nominativeCityName": "Білогірськ" },
  { "id": 225, "genitiveCityName": "Долинської", "nominativeCityName": "Долинська" },
  { "id": 226, "genitiveCityName": "Ізяслава", "nominativeCityName": "Ізяслав" },
  { "id": 227, "genitiveCityName": "Білопілля", "nominativeCityName": "Білопілля" },
  { "id": 228, "genitiveCityName": "Богодухова", "nominativeCityName": "Богодухів" },
  { "id": 229, "genitiveCityName": "Сквири", "nominativeCityName": "Сквира" },
  { "id": 230, "genitiveCityName": "Карлівки", "nominativeCityName": "Карлівка" },
  { "id": 231, "genitiveCityName": "Оріхова", "nominativeCityName": "Оріхів" },
  { "id": 232, "genitiveCityName": "Білозерського", "nominativeCityName": "Білозерське" },
  { "id": 233, "genitiveCityName": "Золотого", "nominativeCityName": "Золоте" },
  { "id": 234, "genitiveCityName": "Бунге", "nominativeCityName": "Бунге" },
  { "id": 235, "genitiveCityName": "Підгородного", "nominativeCityName": "Підгородне" },
  { "id": 236, "genitiveCityName": "Роздільної", "nominativeCityName": "Роздільна" },
  { "id": 237, "genitiveCityName": "Городка", "nominativeCityName": "Городок" },
  { "id": 238, "genitiveCityName": "Вознесенівки", "nominativeCityName": "Вознесенівка" },
  { "id": 239, "genitiveCityName": "Іловайська", "nominativeCityName": "Іловайськ" },
  { "id": 240, "genitiveCityName": "Бережан", "nominativeCityName": "Бережани" },
  { "id": 241, "genitiveCityName": "Новогродівки", "nominativeCityName": "Новогродівка" },
  { "id": 242, "genitiveCityName": "Вугледара", "nominativeCityName": "Вугледар" },
  { "id": 243, "genitiveCityName": "Березані", "nominativeCityName": "Березань" },
  { "id": 244, "genitiveCityName": "Путивля", "nominativeCityName": "Путивль" },
  { "id": 245, "genitiveCityName": "Болграда", "nominativeCityName": "Болград" },
  { "id": 246, "genitiveCityName": "Бару", "nominativeCityName": "Бар" },
  { "id": 247, "genitiveCityName": "Сваляви", "nominativeCityName": "Свалява" },
  { "id": 248, "genitiveCityName": "Богуслава", "nominativeCityName": "Богуслав" },
  { "id": 249, "genitiveCityName": "Гуляйполя", "nominativeCityName": "Гуляйполе" },
  { "id": 250, "genitiveCityName": "Змієва", "nominativeCityName": "Зміїв" },
  { "id": 251, "genitiveCityName": "Овруча", "nominativeCityName": "Овруч" },
  { "id": 252, "genitiveCityName": "Верхньодніпровська", "nominativeCityName": "Верхньодніпровськ" },
  { "id": 253, "genitiveCityName": "Очакова", "nominativeCityName": "Очаків" },
  { "id": 254, "genitiveCityName": "Красногорівки", "nominativeCityName": "Красногорівка" },
  { "id": 255, "genitiveCityName": "Ківерців", "nominativeCityName": "Ківерці" },
  { "id": 256, "genitiveCityName": "Пирятина", "nominativeCityName": "Пирятин" },
  { "id": 257, "genitiveCityName": "Миколаївки", "nominativeCityName": "Миколаївка" },
  { "id": 258, "genitiveCityName": "Часового Яру", "nominativeCityName": "Часів Яр" },
  { "id": 259, "genitiveCityName": "Вільнянська", "nominativeCityName": "Вільнянськ" },
  { "id": 260, "genitiveCityName": "Дунаєвець", "nominativeCityName": "Дунаївці" },
  { "id": 261, "genitiveCityName": "Апостолового", "nominativeCityName": "Апостолове" },
  { "id": 262, "genitiveCityName": "Тального", "nominativeCityName": "Тальне" },
  { "id": 263, "genitiveCityName": "Арциза", "nominativeCityName": "Арциз" },
  { "id": 264, "genitiveCityName": "Нового Бугу", "nominativeCityName": "Новий Буг" },
  { "id": 265, "genitiveCityName": "Тульчина", "nominativeCityName": "Тульчин" },
  { "id": 266, "genitiveCityName": "Гайворона", "nominativeCityName": "Гайворон" },
  { "id": 267, "genitiveCityName": "Голої Пристані", "nominativeCityName": "Гола Пристань" },
  { "id": 268, "genitiveCityName": "Носівки", "nominativeCityName": "Носівка" },
  { "id": 269, "genitiveCityName": "Жашкова", "nominativeCityName": "Жашків" },
  { "id": 270, "genitiveCityName": "Слобожанського", "nominativeCityName": "Слобожанське" },
  { "id": 271, "genitiveCityName": "Городища", "nominativeCityName": "Городище" },
  { "id": 272, "genitiveCityName": "Василівки", "nominativeCityName": "Василівка" },
  { "id": 273, "genitiveCityName": "Кам'янки-Дніпровської", "nominativeCityName": "Кам'янка-Дніпровська" },
  { "id": 274, "genitiveCityName": "Петрово-Красносілля", "nominativeCityName": "Петрово-Красносілля" },
  { "id": 275, "genitiveCityName": "Берислава", "nominativeCityName": "Берислав" },
  { "id": 276, "genitiveCityName": "Снігурівки", "nominativeCityName": "Снігурівка" },
  { "id": 277, "genitiveCityName": "Радомишля", "nominativeCityName": "Радомишль" },
  { "id": 278, "genitiveCityName": "Бурштина", "nominativeCityName": "Бурштин" },
  { "id": 279, "genitiveCityName": "Рахова", "nominativeCityName": "Рахів" },
  { "id": 280, "genitiveCityName": "Новгорода-Сіверського", "nominativeCityName": "Новгород-Сіверський" },
  { "id": 281, "genitiveCityName": "Кам'янки", "nominativeCityName": "Кам'янка" },
  { "id": 282, "genitiveCityName": "Тетієва", "nominativeCityName": "Тетіїв" },
  { "id": 283, "genitiveCityName": "Острога", "nominativeCityName": "Острог" },
  { "id": 284, "genitiveCityName": "Зеленодольська", "nominativeCityName": "Зеленодольськ" },
  { "id": 285, "genitiveCityName": "Боково-Хрустального", "nominativeCityName": "Боково-Хрустальне" },
  { "id": 286, "genitiveCityName": "Хорола", "nominativeCityName": "Хорол" },
  { "id": 287, "genitiveCityName": "Сторожинця", "nominativeCityName": "Сторожинець" },
  { "id": 288, "genitiveCityName": "Судака", "nominativeCityName": "Судак" },
  { "id": 289, "genitiveCityName": "Сіверська", "nominativeCityName": "Сіверськ" },
  { "id": 290, "genitiveCityName": "Корюківки", "nominativeCityName": "Корюківка" },
  { "id": 291, "genitiveCityName": "Біляївки", "nominativeCityName": "Біляївка" },
  { "id": 292, "genitiveCityName": "Гірника", "nominativeCityName": "Гірник" },
  { "id": 293, "genitiveCityName": "Українка", "nominativeCityName": "Українка" },
  { "id": 294, "genitiveCityName": "Нової Одеси", "nominativeCityName": "Нова Одеса" },
  { "id": 295, "genitiveCityName": "Городні", "nominativeCityName": "Городня" },
  { "id": 296, "genitiveCityName": "Щастя", "nominativeCityName": "Щастя" },
  { "id": 297, "genitiveCityName": "Кагарлика", "nominativeCityName": "Кагарлик" },
  { "id": 298, "genitiveCityName": "Жданівки", "nominativeCityName": "Жданівка" },
  { "id": 299, "genitiveCityName": "Березного", "nominativeCityName": "Березне" },
  { "id": 300, "genitiveCityName": "Теребовлі", "nominativeCityName": "Теребовля" },
  { "id": 301, "genitiveCityName": "Винників", "nominativeCityName": "Винники" },
  { "id": 302, "genitiveCityName": "Рожища", "nominativeCityName": "Рожище" },
  { "id": 303, "genitiveCityName": "Яворова", "nominativeCityName": "Яворів" },
  { "id": 304, "genitiveCityName": "Жовкви", "nominativeCityName": "Жовква" },
  { "id": 305, "genitiveCityName": "Таращі", "nominativeCityName": "Тараща" },
  { "id": 306, "genitiveCityName": "Миронівки", "nominativeCityName": "Миронівка" },
  { "id": 307, "genitiveCityName": "Берші", "nominativeCityName": "Бершадь" },
  { "id": 308, "genitiveCityName": "Українська", "nominativeCityName": "Українськ" },
  { "id": 309, "genitiveCityName": "Збаража", "nominativeCityName": "Збараж" },
  { "id": 310, "genitiveCityName": "Новомиргорода", "nominativeCityName": "Новомиргород" },
  { "id": 311, "genitiveCityName": "Узина", "nominativeCityName": "Узин" },
  { "id": 312, "genitiveCityName": "Світлодарська", "nominativeCityName": "Світлодарськ" },
  { "id": 313, "genitiveCityName": "Соледара", "nominativeCityName": "Соледар" },
  { "id": 314, "genitiveCityName": "Баштанки", "nominativeCityName": "Баштанка" },
  { "id": 315, "genitiveCityName": "Малої Виски", "nominativeCityName": "Мала Виска" },
  { "id": 316, "genitiveCityName": "Ірміного", "nominativeCityName": "Ірміно" },
  { "id": 317, "genitiveCityName": "Барвінкового", "nominativeCityName": "Барвінкове" },
  { "id": 318, "genitiveCityName": "Приморська", "nominativeCityName": "Приморськ" },
  { "id": 319, "genitiveCityName": "Мени", "nominativeCityName": "Мена" },
  { "id": 320, "genitiveCityName": "Глобиного", "nominativeCityName": "Глобине" },
  { "id": 321, "genitiveCityName": "Гнівані", "nominativeCityName": "Гнівань" },
  { "id": 322, "genitiveCityName": "Кальміуського", "nominativeCityName": "Кальміуське" },
  { "id": 323, "genitiveCityName": "Ічні", "nominativeCityName": "Ічня" },
  { "id": 324, "genitiveCityName": "Новоазовська", "nominativeCityName": "Новоазовськ" },
  { "id": 325, "genitiveCityName": "Баранівки", "nominativeCityName": "Баранівка" },
  { "id": 326, "genitiveCityName": "Бучача", "nominativeCityName": "Бучач" },
  { "id": 327, "genitiveCityName": "Лохвиці", "nominativeCityName": "Лохвиця" },
  { "id": 328, "genitiveCityName": "Сновська", "nominativeCityName": "Сновськ" },
  { "id": 329, "genitiveCityName": "Бобринця", "nominativeCityName": "Бобринець" },
  { "id": 330, "genitiveCityName": "Немирова", "nominativeCityName": "Немирів" },
  { "id": 331, "genitiveCityName": "Кобеляків", "nominativeCityName": "Кобеляки" },
  { "id": 332, "genitiveCityName": "Родинського", "nominativeCityName": "Родинське" },
  { "id": 333, "genitiveCityName": "Чигирина", "nominativeCityName": "Чигирин" },
  { "id": 334, "genitiveCityName": "Бобровиці", "nominativeCityName": "Бобровиця" },
  { "id": 335, "genitiveCityName": "Соснівки", "nominativeCityName": "Соснівка" },
  { "id": 336, "genitiveCityName": "Жидачева", "nominativeCityName": "Жидачів" },
  { "id": 337, "genitiveCityName": "Ямполя", "nominativeCityName": "Ямпіль" },
  { "id": 338, "genitiveCityName": "Моспиного", "nominativeCityName": "Моспине" },
  { "id": 339, "genitiveCityName": "Борзни", "nominativeCityName": "Борзна" },
  { "id": 340, "genitiveCityName": "Щолкіного", "nominativeCityName": "Щолкіне" },
  { "id": 341, "genitiveCityName": "Бурині", "nominativeCityName": "Буринь" },
  { "id": 342, "genitiveCityName": "Кам'янки-Бузької", "nominativeCityName": "Кам'янка-Бузька" },
  { "id": 343, "genitiveCityName": "Гребінки", "nominativeCityName": "Гребінка" },
  { "id": 344, "genitiveCityName": "Христинівки", "nominativeCityName": "Христинівка" },
  { "id": 345, "genitiveCityName": "Гірського", "nominativeCityName": "Гірське" },
  { "id": 346, "genitiveCityName": "Таврійська", "nominativeCityName": "Таврійськ" },
  { "id": 347, "genitiveCityName": "Борщова", "nominativeCityName": "Борщів" },
  { "id": 348, "genitiveCityName": "Зимогір'я", "nominativeCityName": "Зимогір'я" },
  { "id": 349, "genitiveCityName": "Хотина", "nominativeCityName": "Хотин" },
  { "id": 350, "genitiveCityName": "Іллінців", "nominativeCityName": "Іллінці" },
  { "id": 351, "genitiveCityName": "Помічної", "nominativeCityName": "Помічна" },
  { "id": 352, "genitiveCityName": "Олевська", "nominativeCityName": "Олевськ" },
//   { "id": 353, "genitiveCityName": "Камня-Каширського", "nominativeCityName": "Камінь-Каширський" },
  { "id": 354, "genitiveCityName": "Татарбунарів", "nominativeCityName": "Татарбунари" },
  { "id": 355, "genitiveCityName": "Погребища", "nominativeCityName": "Погребище" },
  { "id": 356, "genitiveCityName": "Мар'їнки", "nominativeCityName": "Мар'їнка" },
  { "id": 357, "genitiveCityName": "Болехова", "nominativeCityName": "Болехів" },
  { "id": 358, "genitiveCityName": "Інкермана", "nominativeCityName": "Інкерман" },
  { "id": 359, "genitiveCityName": "Зінькова", "nominativeCityName": "Зіньків" },
  { "id": 360, "genitiveCityName": "Ходорова", "nominativeCityName": "Ходорів" },
  { "id": 361, "genitiveCityName": "Снятина", "nominativeCityName": "Снятин" },
  { "id": 362, "genitiveCityName": "Деражні", "nominativeCityName": "Деражня" },
  { "id": 363, "genitiveCityName": "Любомля", "nominativeCityName": "Любомль" },
  { "id": 364, "genitiveCityName": "Валок", "nominativeCityName": "Валки" },
  { "id": 365, "genitiveCityName": "Новодністровська", "nominativeCityName": "Новодністровськ" },
  { "id": 366, "genitiveCityName": "Радивилова", "nominativeCityName": "Радивилів" },
  { "id": 367, "genitiveCityName": "Вуглегірська", "nominativeCityName": "Вуглегірськ" },
  { "id": 368, "genitiveCityName": "Сокирян", "nominativeCityName": "Сокиряни" },
  { "id": 369, "genitiveCityName": "Верхівцевого", "nominativeCityName": "Верхівцеве" },
  { "id": 370, "genitiveCityName": "Заліщиків", "nominativeCityName": "Заліщики" },
  { "id": 371, "genitiveCityName": "Старого Криму", "nominativeCityName": "Старий Крим" },
  { "id": 372, "genitiveCityName": "Білицького", "nominativeCityName": "Білицьке" },
  { "id": 373, "genitiveCityName": "Перещепиного", "nominativeCityName": "Перещепине" },
  { "id": 374, "genitiveCityName": "Андрушівки", "nominativeCityName": "Андрушівка" },
  { "id": 375, "genitiveCityName": "Пустомитів", "nominativeCityName": "Пустомити" },
  { "id": 376, "genitiveCityName": "Городенки", "nominativeCityName": "Городенка" },
  { "id": 377, "genitiveCityName": "Тисмениці", "nominativeCityName": "Тисмениця" },
  { "id": 378, "genitiveCityName": "Тячова", "nominativeCityName": "Тячів" },
  { "id": 379, "genitiveCityName": "Семенівки", "nominativeCityName": "Семенівка" },
  { "id": 380, "genitiveCityName": "Дубровиці", "nominativeCityName": "Дубровиця" },
  { "id": 381, "genitiveCityName": "Кодими", "nominativeCityName": "Кодима" },
  { "id": 382, "genitiveCityName": "Іршави", "nominativeCityName": "Іршава" },
  { "id": 383, "genitiveCityName": "Березівки", "nominativeCityName": "Березівка" },
  { "id": 384, "genitiveCityName": "Ананьєва", "nominativeCityName": "Ананьїв" },
  { "id": 385, "genitiveCityName": "Монастирища", "nominativeCityName": "Монастирище" },
  { "id": 386, "genitiveCityName": "Решетилівки", "nominativeCityName": "Решетилівка" },
  { "id": 387, "genitiveCityName": "Липовця", "nominativeCityName": "Липовець" },
  { "id": 388, "genitiveCityName": "Вилкового", "nominativeCityName": "Вилкове" },
  { "id": 389, "genitiveCityName": "Радехова", "nominativeCityName": "Радехів" },
  { "id": 390, "genitiveCityName": "Мостиськ", "nominativeCityName": "Мостиська" },
  { "id": 391, "genitiveCityName": "Кипучого", "nominativeCityName": "Кипуче" },
  { "id": 392, "genitiveCityName": "Новодружеська", "nominativeCityName": "Новодружеськ" },
  { "id": 393, "genitiveCityName": "Заводського", "nominativeCityName": "Заводське" },
  { "id": 394, "genitiveCityName": "Алупки", "nominativeCityName": "Алупка" },
  { "id": 395, "genitiveCityName": "Горохова", "nominativeCityName": "Горохів" },
  { "id": 396, "genitiveCityName": "Привілля", "nominativeCityName": "Привілля" },
  { "id": 397, "genitiveCityName": "Чопа", "nominativeCityName": "Чоп" },
  { "id": 398, "genitiveCityName": "Заставної", "nominativeCityName": "Заставна" },
  { "id": 399, "genitiveCityName": "Зоринська", "nominativeCityName": "Зоринськ" },
  { "id": 400, "genitiveCityName": "Тлумача", "nominativeCityName": "Тлумач" },
  { "id": 401, "genitiveCityName": "Теплодара", "nominativeCityName": "Теплодар" },
  {"id": 402, "genitiveCityName": "Ланівців", "nominativeCityName": "Ланівці"},
  {"id": 403, "genitiveCityName": "Буска", "nominativeCityName": "Буськ"},
  {"id": 404, "genitiveCityName": "Корця", "nominativeCityName": "Корець"},
  {"id": 405, "genitiveCityName": "Рогатина", "nominativeCityName": "Рогатин"},
  {"id": 406, "genitiveCityName": "Дублян", "nominativeCityName": "Дубляни"},
  {"id": 407, "genitiveCityName": "Ржищева", "nominativeCityName": "Ржищів"},
  {"id": 408, "genitiveCityName": "Новоселиці", "nominativeCityName": "Новоселиця"},
  {"id": 409, "genitiveCityName": "Ворожби", "nominativeCityName": "Ворожба"},
  {"id": 410, "genitiveCityName": "Косова", "nominativeCityName": "Косів"},
  {"id": 411, "genitiveCityName": "Почаєва", "nominativeCityName": "Почаїв"},
  {"id": 412, "genitiveCityName": "Рави-Руської", "nominativeCityName": "Рава-Руська"},
  {"id": 413, "genitiveCityName": "Молочанська", "nominativeCityName": "Молочанськ"},
  {"id": 414, "genitiveCityName": "Яремчого", "nominativeCityName": "Яремче"},
  {"id": 415, "genitiveCityName": "Турки", "nominativeCityName": "Турка"},
  {"id": 416, "genitiveCityName": "Кіцмані", "nominativeCityName": "Кіцмань"},
  {"id": 417, "genitiveCityName": "Перемишлян", "nominativeCityName": "Перемишляни"},
  {"id": 418, "genitiveCityName": "Благовіщенського", "nominativeCityName": "Благовіщенське"},
  {"id": 419, "genitiveCityName": "Середини-Буди", "nominativeCityName": "Середина-Буда"},
  {"id": 420, "genitiveCityName": "Зборова", "nominativeCityName": "Зборів"},
  {"id": 421, "genitiveCityName": "Хоросткова", "nominativeCityName": "Хоростків"},
  {"id": 422, "genitiveCityName": "Остра", "nominativeCityName": "Остер"},
  {"id": 423, "genitiveCityName": "Шаргорода", "nominativeCityName": "Шаргород"},
  {"id": 424, "genitiveCityName": "Перечина", "nominativeCityName": "Перечин"},
  {"id": 425, "genitiveCityName": "Олександрівська", "nominativeCityName": "Олександрівськ"},
  {"id": 426, "genitiveCityName": "Копичинець", "nominativeCityName": "Копичинці"},
  {"id": 427, "genitiveCityName": "Сколів", "nominativeCityName": "Сколе"},
  {"id": 428, "genitiveCityName": "Залізного", "nominativeCityName": "Залізне"},
  {"id": 429, "genitiveCityName": "Судової Вишні", "nominativeCityName": "Судова Вишня"},
  {"id": 430, "genitiveCityName": "Галича", "nominativeCityName": "Галич"},
  {"id": 431, "genitiveCityName": "Моршина", "nominativeCityName": "Моршин"},
  {"id": 432, "genitiveCityName": "Монастириськ", "nominativeCityName": "Монастириська"},
  {"id": 433, "genitiveCityName": "Міусинська", "nominativeCityName": "Міусинськ"},
  {"id": 434, "genitiveCityName": "Вашковець", "nominativeCityName": "Вашківці"},
  {"id": 435, "genitiveCityName": "Великих Мостів", "nominativeCityName": "Великі Мости"},
  {"id": 436, "genitiveCityName": "Чуднова", "nominativeCityName": "Чуднів"},
  {"id": 437, "genitiveCityName": "Хутора-Михайлівського", "nominativeCityName": "Хутір-Михайлівський"},
  {"id": 438, "genitiveCityName": "Старого Самбора", "nominativeCityName": "Старий Самбір"},
  {"id": 439, "genitiveCityName": "Шумська", "nominativeCityName": "Шумськ"},
  {"id": 440, "genitiveCityName": "Святогірська", "nominativeCityName": "Святогірськ"},
  {"id": 441, "genitiveCityName": "Алмазної", "nominativeCityName": "Алмазна"},
  {"id": 442, "genitiveCityName": "Вижниці", "nominativeCityName": "Вижниця"},
  {"id": 443, "genitiveCityName": "Добромиля", "nominativeCityName": "Добромиль"},
  {"id": 444, "genitiveCityName": "Рудок", "nominativeCityName": "Рудки"},
  {"id": 445, "genitiveCityName": "Хирова", "nominativeCityName": "Хирів"},
  {"id": 446, "genitiveCityName": "Скалата", "nominativeCityName": "Скалат"},
  {"id": 447, "genitiveCityName": "Комарна", "nominativeCityName": "Комарно"},
  {"id": 448, "genitiveCityName": "Бібрки", "nominativeCityName": "Бібрка"},
  {"id": 449, "genitiveCityName": "Нового Калинова", "nominativeCityName": "Новий Калинів"},
  {"id": 450, "genitiveCityName": "Глинян", "nominativeCityName": "Глиняни"},
  {"id": 451, "genitiveCityName": "Підгайців", "nominativeCityName": "Підгайці"},
  {"id": 452, "genitiveCityName": "Батурина", "nominativeCityName": "Батурин"},
  {"id": 453, "genitiveCityName": "Олики", "nominativeCityName": "Олика"},
  {"id": 454, "genitiveCityName": "Белза", "nominativeCityName": "Белз"},
  {"id": 455, "genitiveCityName": "Устилуга", "nominativeCityName": "Устилуг"},
  {"id": 456, "genitiveCityName": "Герци", "nominativeCityName": "Герца"},
  {"id": 457, "genitiveCityName": "Берестечка", "nominativeCityName": "Берестечко"},
  {"id": 458, "genitiveCityName": "Угнева", "nominativeCityName": "Угнів"},
  {"id": 459, "genitiveCityName": "Прип'яті", "nominativeCityName": "Прип'ять"},
  {"id": 460, "genitiveCityName": "Чорнобиля", "nominativeCityName": "Чорнобиль"}
]

export function normalizeCityNames(address) {
    const parts = address.split(',')
    let city

    const processed = parts
        .map( part => {
                const lower = part.toLowerCase()
                const except = !!exceptionAddressTypes.find(type => lower.includes(type.name))
                if (except) {
                    return part
                }
                city = city || cities.find(city => {
                    const regex = new RegExp(`(${city.genitiveCityName.toLowerCase()}|${city.nominativeCityName.toLowerCase()})(\s|,| |$)`, 'gi')
                    return lower.match(regex)
                }) 
                
                if (city) {
                    const regex = new RegExp(`(м. )?(${city.genitiveCityName.toLowerCase()}|${city.nominativeCityName.toLowerCase()})(\s|,| |$)`, 'gi');
                    const result = part.replace(
                        regex,
                        ''
                    )
                    return result
                }
                return part
            }
        )
    let result = processed.join(',')
    if (city) {
        result = `м. ${city.nominativeCityName}, ${result}`
    } 
    return result.replaceAll(' ,', ',').replace(/[,]{1,}/g, ',').replace(/[\s]{1,}/g, ' ').trim();

}