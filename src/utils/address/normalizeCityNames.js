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
        "name": "обл."
    },
    {
        "id": 5,
        "name": "р-н"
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
    "genitiveCityName": "Івано-Франківська",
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
    {
    "id": 46,
    "genitiveCityName": "Кам'янця-Подільського",
    "nominativeCityName": "Кам'янець-Подільський"
    },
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
    {
    "id": 96,
    "genitiveCityName": "Білгорода-Дністровського",
    "nominativeCityName": "Білгород-Дністровський"
    },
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
    }
]

export function normalizeCityNames(address) {
    const parts = address.split(',')

    // "genitiveCityName": "Бердянська",
    // "nominativeCityName": "Бердянськ"

    const processed = parts
        .map( part => {
                const lower = part.toLowerCase()
                const except = !!exceptionAddressTypes.find(type => lower.includes(type.name))
                if (except) {
                    return part
                }
                const city = cities.find(city => lower.includes(city.genitiveCityName.toLowerCase()) || lower.includes(city.nominativeCityName.toLowerCase()))
                
                if (city) {
                    const regex = new RegExp(`(${city.genitiveCityName.toLowerCase()}|${city.nominativeCityName.toLowerCase()})`, 'gi');
                    const result = lower.replace(
                        regex,
                        city.nominativeCityName
                    )
                    return result.includes('м.')
                        ? result
                        : 'м. ' + result
                }
                return part
            }
        )

  
      const without = processed.filter(part => !part.includes('м.'))
      const contain = processed.filter(part => part.includes('м.'))

      return [...contain, ...without].join(', ').replace(/[\s]{1,}/g, ' ')

}