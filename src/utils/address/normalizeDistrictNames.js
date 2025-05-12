
const exceptionAddressTypes = [
    {
        "id": 1,
        "name": "просп."
    },
    {
        "id": 2,
        "name": "бульв."
    },
    {
        "id": 3,
        "name": "пров."
    },
    {
        "id": 4,
        "name": "пр-д"
    },
    {
        "id": 5,
        "name": "туп."
    },
    {
        "id": 6,
        "name": "узв."
    }
]

const districts = [
    {
    "id": 1,
    "genitiveDistrictName": "святошинського",
    "nominativeDistrictName": "святошинський"
    },
    {
    "id": 2,
    "genitiveDistrictName": "солом'янського",
    "nominativeDistrictName": "солом'янський"
    },
    {
    "id": 3,
    "genitiveDistrictName": "подільського",
    "nominativeDistrictName": "подільський"
    },
    {
    "id": 4,
    "genitiveDistrictName": "печерського",
    "nominativeDistrictName": "печерський"
    },
    {
    "id": 5,
    "genitiveDistrictName": "оболонського",
    "nominativeDistrictName": "оболонський"
    },
    {
    "id": 6,
    "genitiveDistrictName": "дарницького",
    "nominativeDistrictName": "дарницький"
    },
    {
    "id": 7,
    "genitiveDistrictName": "дніпровського",
    "nominativeDistrictName": "дніпровський"
    },
    {
    "id": 8,
    "genitiveDistrictName": "деснянського",
    "nominativeDistrictName": "деснянський"
    },
    {
    "id": 9,
    "genitiveDistrictName": "голосіївського",
    "nominativeDistrictName": "голосіївський"
    },
    {
    "id": 10,
    "genitiveDistrictName": "шевченківського",
    "nominativeDistrictName": "шевченківський"
    },
    {
    "id": 11,
    "genitiveDistrictName": "алчевського",
    "nominativeDistrictName": "алчевський"
    },
    {
    "id": 12,
    "genitiveDistrictName": "бахмутського",
    "nominativeDistrictName": "бахмутський"
    },
    {
    "id": 13,
    "genitiveDistrictName": "баштанського",
    "nominativeDistrictName": "баштанський"
    },
    {
    "id": 14,
    "genitiveDistrictName": "бердичівського",
    "nominativeDistrictName": "бердичівський"
    },
    {
    "id": 15,
    "genitiveDistrictName": "бердянського",
    "nominativeDistrictName": "бердянський"
    },
    {
    "id": 16,
    "genitiveDistrictName": "берегівського",
    "nominativeDistrictName": "берегівський"
    },
    {
    "id": 17,
    "genitiveDistrictName": "березівського",
    "nominativeDistrictName": "березівський"
    },
    {
    "id": 18,
    "genitiveDistrictName": "берестинського",
    "nominativeDistrictName": "берестинський"
    },
    {
    "id": 19,
    "genitiveDistrictName": "бериславського",
    "nominativeDistrictName": "бериславський"
    },
    {
    "id": 20,
    "genitiveDistrictName": "білоцерківського",
    "nominativeDistrictName": "білоцерківський"
    },
    {
    "id": 21,
    "genitiveDistrictName": "богодухівського",
    "nominativeDistrictName": "богодухівський"
    },
    {
    "id": 22,
    "genitiveDistrictName": "болградського",
    "nominativeDistrictName": "болградський"
    },
    {
    "id": 23,
    "genitiveDistrictName": "бориспільського",
    "nominativeDistrictName": "бориспільський"
    },
    {
    "id": 24,
    "genitiveDistrictName": "броварського",
    "nominativeDistrictName": "броварський"
    },
    {
    "id": 25,
    "genitiveDistrictName": "бучанського",
    "nominativeDistrictName": "бучанський"
    },
    {
    "id": 26,
    "genitiveDistrictName": "вараського",
    "nominativeDistrictName": "вараський"
    },
    {
    "id": 27,
    "genitiveDistrictName": "василівського",
    "nominativeDistrictName": "василівський"
    },
    {
    "id": 28,
    "genitiveDistrictName": "верховинського",
    "nominativeDistrictName": "верховинський"
    },
    {
    "id": 29,
    "genitiveDistrictName": "вижницького",
    "nominativeDistrictName": "вижницький"
    },
    {
    "id": 30,
    "genitiveDistrictName": "вишгородського",
    "nominativeDistrictName": "вишгородський"
    },
    {
    "id": 31,
    "genitiveDistrictName": "вінницького",
    "nominativeDistrictName": "вінницький"
    },
    {
    "id": 32,
    "genitiveDistrictName": "вознесенського",
    "nominativeDistrictName": "вознесенський"
    },
    {
    "id": 33,
    "genitiveDistrictName": "волноваського",
    "nominativeDistrictName": "волноваський"
    },
    {
    "id": 34,
    "genitiveDistrictName": "володимирського",
    "nominativeDistrictName": "володимирський"
    },
    {
    "id": 35,
    "genitiveDistrictName": "гайсинського",
    "nominativeDistrictName": "гайсинський"
    },
    {
    "id": 36,
    "genitiveDistrictName": "генічеського",
    "nominativeDistrictName": "генічеський"
    },
    {
    "id": 37,
    "genitiveDistrictName": "голованівського",
    "nominativeDistrictName": "голованівський"
    },
    {
    "id": 38,
    "genitiveDistrictName": "горлівського",
    "nominativeDistrictName": "горлівський"
    },
    {
    "id": 39,
    "genitiveDistrictName": "дністровського",
    "nominativeDistrictName": "дністровський"
    },
    {
    "id": 40,
    "genitiveDistrictName": "довжанського",
    "nominativeDistrictName": "довжанський"
    },
    {
    "id": 41,
    "genitiveDistrictName": "донецького",
    "nominativeDistrictName": "донецький"
    },
    {
    "id": 42,
    "genitiveDistrictName": "дрогобицького",
    "nominativeDistrictName": "дрогобицький"
    },
    {
    "id": 43,
    "genitiveDistrictName": "дубенського",
    "nominativeDistrictName": "дубенський"
    },
    {
    "id": 44,
    "genitiveDistrictName": "житомирського",
    "nominativeDistrictName": "житомирський"
    },
    {
    "id": 45,
    "genitiveDistrictName": "жмеринського",
    "nominativeDistrictName": "жмеринський"
    },
    {
    "id": 46,
    "genitiveDistrictName": "запорізького",
    "nominativeDistrictName": "запорізький"
    },
    {
    "id": 47,
    "genitiveDistrictName": "звенигородського",
    "nominativeDistrictName": "звенигородський"
    },
    {
    "id": 48,
    "genitiveDistrictName": "звягельського",
    "nominativeDistrictName": "звягельський"
    },
    {
    "id": 49,
    "genitiveDistrictName": "золотоніського",
    "nominativeDistrictName": "золотоніський"
    },
    {
    "id": 50,
    "genitiveDistrictName": "золочівського",
    "nominativeDistrictName": "золочівський"
    },
    {
    "id": 51,
    "genitiveDistrictName": "івано-франківського",
    "nominativeDistrictName": "івано-франківський"
    },
    {
    "id": 52,
    "genitiveDistrictName": "ізмаїльського",
    "nominativeDistrictName": "ізмаїльський"
    },
    {
    "id": 53,
    "genitiveDistrictName": "ізюмського",
    "nominativeDistrictName": "ізюмський"
    },
    {
    "id": 54,
    "genitiveDistrictName": "калуського",
    "nominativeDistrictName": "калуський"
    },
    {
    "id": 55,
    "genitiveDistrictName": "кальміуського",
    "nominativeDistrictName": "кальміуський"
    },
    {
    "id": 56,
    "genitiveDistrictName": "кам'янського",
    "nominativeDistrictName": "кам'янський"
    },
    {
    "id": 57,
    "genitiveDistrictName": "каховського",
    "nominativeDistrictName": "каховський"
    },
    {
    "id": 58,
    "genitiveDistrictName": "ковельського",
    "nominativeDistrictName": "ковельський"
    },
    {
    "id": 59,
    "genitiveDistrictName": "коломийського",
    "nominativeDistrictName": "коломийський"
    },
    {
    "id": 60,
    "genitiveDistrictName": "конотопського",
    "nominativeDistrictName": "конотопський"
    },
    {
    "id": 61,
    "genitiveDistrictName": "коростенського",
    "nominativeDistrictName": "коростенський"
    },
    {
    "id": 62,
    "genitiveDistrictName": "корюківського",
    "nominativeDistrictName": "корюківський"
    },
    {
    "id": 63,
    "genitiveDistrictName": "косівського",
    "nominativeDistrictName": "косівський"
    },
    {
    "id": 64,
    "genitiveDistrictName": "краматорського",
    "nominativeDistrictName": "краматорський"
    },
    {
    "id": 65,
    "genitiveDistrictName": "красноградського",
    "nominativeDistrictName": "красноградський"
    },
    {
    "id": 66,
    "genitiveDistrictName": "кременецького",
    "nominativeDistrictName": "кременецький"
    },
    {
    "id": 67,
    "genitiveDistrictName": "кременчуцького",
    "nominativeDistrictName": "кременчуцький"
    },
    {
    "id": 68,
    "genitiveDistrictName": "криворізького",
    "nominativeDistrictName": "криворізький"
    },
    {
    "id": 69,
    "genitiveDistrictName": "куп'янського",
    "nominativeDistrictName": "куп'янський"
    },
    {
    "id": 70,
    "genitiveDistrictName": "лозівського",
    "nominativeDistrictName": "лозівський"
    },
    {
    "id": 71,
    "genitiveDistrictName": "лубенського",
    "nominativeDistrictName": "лубенський"
    },
    {
    "id": 72,
    "genitiveDistrictName": "луганського",
    "nominativeDistrictName": "луганський"
    },
    {
    "id": 73,
    "genitiveDistrictName": "луцького",
    "nominativeDistrictName": "луцький"
    },
    {
    "id": 74,
    "genitiveDistrictName": "львівського",
    "nominativeDistrictName": "львівський"
    },
    {
    "id": 75,
    "genitiveDistrictName": "маріупольського",
    "nominativeDistrictName": "маріупольський"
    },
    {
    "id": 76,
    "genitiveDistrictName": "мелітопольського",
    "nominativeDistrictName": "мелітопольський"
    },
    {
    "id": 77,
    "genitiveDistrictName": "миколаївського",
    "nominativeDistrictName": "миколаївський"
    },
    {
    "id": 78,
    "genitiveDistrictName": "миргородського",
    "nominativeDistrictName": "миргородський"
    },
    {
    "id": 79,
    "genitiveDistrictName": "мукачівського",
    "nominativeDistrictName": "мукачівський"
    },
    {
    "id": 80,
    "genitiveDistrictName": "надвірнянського",
    "nominativeDistrictName": "надвірнянський"
    },
    {
    "id": 81,
    "genitiveDistrictName": "ніжинського",
    "nominativeDistrictName": "ніжинський"
    },
    {
    "id": 82,
    "genitiveDistrictName": "нікопольського",
    "nominativeDistrictName": "нікопольський"
    },
    {
    "id": 83,
    "genitiveDistrictName": "новгород-сіверського",
    "nominativeDistrictName": "новгород-сіверський"
    },
    {
    "id": 84,
    "genitiveDistrictName": "новомосковського",
    "nominativeDistrictName": "новомосковський"
    },
    {
    "id": 85,
    "genitiveDistrictName": "новоукраїнського",
    "nominativeDistrictName": "новоукраїнський"
    },
    {
    "id": 86,
    "genitiveDistrictName": "обухівського",
    "nominativeDistrictName": "обухівський"
    },
    {
    "id": 87,
    "genitiveDistrictName": "овруцького",
    "nominativeDistrictName": "овруцький"
    },
    {
    "id": 88,
    "genitiveDistrictName": "одеського",
    "nominativeDistrictName": "одеський"
    },
    {
    "id": 89,
    "genitiveDistrictName": "олександрійського",
    "nominativeDistrictName": "олександрійський"
    },
    {
    "id": 90,
    "genitiveDistrictName": "охтирського",
    "nominativeDistrictName": "охтирський"
    },
    {
    "id": 91,
    "genitiveDistrictName": "павлоградського",
    "nominativeDistrictName": "павлоградський"
    },
    {
    "id": 92,
    "genitiveDistrictName": "первомайського",
    "nominativeDistrictName": "первомайський"
    },
    {
    "id": 93,
    "genitiveDistrictName": "покровського",
    "nominativeDistrictName": "покровський"
    },
    {
    "id": 94,
    "genitiveDistrictName": "пологівського",
    "nominativeDistrictName": "пологівський"
    },
    {
    "id": 95,
    "genitiveDistrictName": "полтавського",
    "nominativeDistrictName": "полтавський"
    },
    {
    "id": 96,
    "genitiveDistrictName": "прилуцького",
    "nominativeDistrictName": "прилуцький"
    },
    {
    "id": 97,
    "genitiveDistrictName": "рахівського",
    "nominativeDistrictName": "рахівський"
    },
    {
    "id": 98,
    "genitiveDistrictName": "рівненського",
    "nominativeDistrictName": "рівненський"
    },
    {
    "id": 99,
    "genitiveDistrictName": "ровеньківського",
    "nominativeDistrictName": "ровеньківський"
    },
    {
    "id": 100,
    "genitiveDistrictName": "роздільнянського",
    "nominativeDistrictName": "роздільнянський"
    },
    {
    "id": 101,
    "genitiveDistrictName": "роменського",
    "nominativeDistrictName": "роменський"
    },
    {
    "id": 102,
    "genitiveDistrictName": "самарівського",
    "nominativeDistrictName": "самарівський"
    },
    {
    "id": 103,
    "genitiveDistrictName": "самбірського",
    "nominativeDistrictName": "самбірський"
    },
    {
    "id": 104,
    "genitiveDistrictName": "сарненського",
    "nominativeDistrictName": "сарненський"
    },
    {
    "id": 105,
    "genitiveDistrictName": "сватівського",
    "nominativeDistrictName": "сватівський"
    },
    {
    "id": 106,
    "genitiveDistrictName": "сєвєродонецького",
    "nominativeDistrictName": "сєвєродонецький"
    },
    {
    "id": 107,
    "genitiveDistrictName": "синельниківського",
    "nominativeDistrictName": "синельниківський"
    },
    {
    "id": 108,
    "genitiveDistrictName": "сіверськодонецького",
    "nominativeDistrictName": "сіверськодонецький"
    },
    {
    "id": 109,
    "genitiveDistrictName": "скадовського",
    "nominativeDistrictName": "скадовський"
    },
    {
    "id": 110,
    "genitiveDistrictName": "старобільського",
    "nominativeDistrictName": "старобільський"
    },
    {
    "id": 111,
    "genitiveDistrictName": "стрийського",
    "nominativeDistrictName": "стрийський"
    },
    {
    "id": 112,
    "genitiveDistrictName": "сумського",
    "nominativeDistrictName": "сумський"
    },
    {
    "id": 113,
    "genitiveDistrictName": "тернопільського",
    "nominativeDistrictName": "тернопільський"
    },
    {
    "id": 114,
    "genitiveDistrictName": "тульчинського",
    "nominativeDistrictName": "тульчинський"
    },
    {
    "id": 115,
    "genitiveDistrictName": "тячівського",
    "nominativeDistrictName": "тячівський"
    },
    {
    "id": 116,
    "genitiveDistrictName": "ужгородського",
    "nominativeDistrictName": "ужгородський"
    },
    {
    "id": 117,
    "genitiveDistrictName": "уманського",
    "nominativeDistrictName": "уманський"
    },
    {
    "id": 118,
    "genitiveDistrictName": "фастівського",
    "nominativeDistrictName": "фастівський"
    },
    {
    "id": 119,
    "genitiveDistrictName": "харківського",
    "nominativeDistrictName": "харківський"
    },
    {
    "id": 120,
    "genitiveDistrictName": "херсонського",
    "nominativeDistrictName": "херсонський"
    },
    {
    "id": 121,
    "genitiveDistrictName": "хмільницького",
    "nominativeDistrictName": "хмільницький"
    },
    {
    "id": 122,
    "genitiveDistrictName": "хустського",
    "nominativeDistrictName": "хустський"
    },
    {
    "id": 123,
    "genitiveDistrictName": "червоноградського",
    "nominativeDistrictName": "червоноградський"
    },
    {
    "id": 124,
    "genitiveDistrictName": "черкаського",
    "nominativeDistrictName": "черкаський"
    },
    {
    "id": 125,
    "genitiveDistrictName": "чернівецького",
    "nominativeDistrictName": "чернівецький"
    },
    {
    "id": 126,
    "genitiveDistrictName": "чернігівського",
    "nominativeDistrictName": "чернігівський"
    },
    {
    "id": 127,
    "genitiveDistrictName": "чортківського",
    "nominativeDistrictName": "чортківський"
    },
    {
    "id": 128,
    "genitiveDistrictName": "чугуївського",
    "nominativeDistrictName": "чугуївський"
    },
    {
    "id": 129,
    "genitiveDistrictName": "шепетівського",
    "nominativeDistrictName": "шепетівський"
    },
    {
    "id": 130,
    "genitiveDistrictName": "шептицького",
    "nominativeDistrictName": "шептицький"
    },
    {
    "id": 131,
    "genitiveDistrictName": "шосткинського",
    "nominativeDistrictName": "шосткинський"
    },
    {
    "id": 132,
    "genitiveDistrictName": "щастинського",
    "nominativeDistrictName": "щастинський"
    },
    {
    "id": 133,
    "genitiveDistrictName": "яворівського",
    "nominativeDistrictName": "яворівський"
    }
]

export function normalizeDistrictNames(address) {
    const parts = address.split(',')

    const processed = parts
        .map( part => {
                const lower = ' ' + part.toLowerCase()
                const except = !!exceptionAddressTypes.find(type => lower.includes(type.name))
                if (except) {
                    return part
                }
                const district = districts.find(district => lower.includes(' ' + district.genitiveDistrictName) || lower.includes(' ' + district.nominativeDistrictName))
                if (district) {
                    const time =  lower.replace(
                         district.genitiveDistrictName,
                        district.nominativeDistrictName
                    ).replace(
                        district.nominativeDistrictName,
                        ''
                    ).replace('р-н', ',')
                    + `, ${district.nominativeDistrictName.charAt(0).toUpperCase()}${district.nominativeDistrictName.slice(1)} р-н`
                    return time
                }
                return part
            }
        )
        const without = processed.filter(part => !part.includes('р-н'))
        const contain = processed.filter(part => part.includes('р-н'))

        return [...without, ...contain].join(', ').replace(/[\s]{1,}/g, ' ').replaceAll(' ,', ',').replace(/[,]{1,}/g, ',')
} 
