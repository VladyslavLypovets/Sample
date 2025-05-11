const exceptionAddressTypes = [
      {
        "id": 1,
        "name": "метро"
      },
      {
        "id": 2,
        "name": "дор."
      },
      {
        "id": 3,
        "name": "пл."
      },
      {
        "id": 4,
        "name": "ал."
      },
      {
        "id": 5,
        "name": "вул."
      }
]
const regions = [
      {
        "id": 1,
        "genitiveRegionName": "вінницької",
        "nominativeRegionName": "вінницька"
      },
      {
        "id": 2,
        "genitiveRegionName": "волинської",
        "nominativeRegionName": "волинська"
      },
      {
        "id": 3,
        "genitiveRegionName": "дніпропетровської",
        "nominativeRegionName": "дніпропетровська"
      },
      {
        "id": 4,
        "genitiveRegionName": "донецької",
        "nominativeRegionName": "донецька"
      },
      {
        "id": 5,
        "genitiveRegionName": "житомирської",
        "nominativeRegionName": "житомирська"
      },
      {
        "id": 6,
        "genitiveRegionName": "закарпатської",
        "nominativeRegionName": "закарпатська"
      },
      {
        "id": 7,
        "genitiveRegionName": "запорізької",
        "nominativeRegionName": "запорізька"
      },
      {
        "id": 8,
        "genitiveRegionName": "івано-франківської",
        "nominativeRegionName": "івано-франківська"
      },
      {
        "id": 9,
        "genitiveRegionName": "київської",
        "nominativeRegionName": "київська"
      },
      {
        "id": 10,
        "genitiveRegionName": "кіровоградської",
        "nominativeRegionName": "кіровоградська"
      },
      {
        "id": 11,
        "genitiveRegionName": "кропивницької",
        "nominativeRegionName": "кропивницька"
      },
      {
        "id": 12,
        "genitiveRegionName": "луганської",
        "nominativeRegionName": "луганська"
      },
      {
        "id": 13,
        "genitiveRegionName": "львівської",
        "nominativeRegionName": "львівська"
      },
      {
        "id": 14,
        "genitiveRegionName": "миколаївської",
        "nominativeRegionName": "миколаївська"
      },
      {
        "id": 15,
        "genitiveRegionName": "одеської",
        "nominativeRegionName": "одеська"
      },
      {
        "id": 16,
        "genitiveRegionName": "полтавської",
        "nominativeRegionName": "полтавська"
      },
      {
        "id": 17,
        "genitiveRegionName": "рівненської",
        "nominativeRegionName": "рівненська"
      },
      {
        "id": 18,
        "genitiveRegionName": "сумської",
        "nominativeRegionName": "сумська"
      },
      {
        "id": 19,
        "genitiveRegionName": "тернопільської",
        "nominativeRegionName": "тернопільська"
      },
      {
        "id": 20,
        "genitiveRegionName": "харківської",
        "nominativeRegionName": "харківська"
      },
      {
        "id": 21,
        "genitiveRegionName": "херсонської",
        "nominativeRegionName": "херсонська"
      },
      {
        "id": 22,
        "genitiveRegionName": "хмельницької",
        "nominativeRegionName": "хмельницька"
      },
      {
        "id": 23,
        "genitiveRegionName": "черкаської",
        "nominativeRegionName": "черкаська"
      },
      {
        "id": 24,
        "genitiveRegionName": "чернівецької",
        "nominativeRegionName": "чернівецька"
      },
      {
        "id": 25,
        "genitiveRegionName": "чернігівської",
        "nominativeRegionName": "чернігівська"
      }
]

export function normalizeRegionNames(address) {
    const parts = address.split(',')
      .map(part => part.trim())

    const processed = parts
        .map(part => {
                const lower = part.toLowerCase()
                const except = !!exceptionAddressTypes.find(type => lower.includes(type.name))
                if (except) {
                    return part
                }
                const region = regions.find(region => lower.includes(region.genitiveRegionName) || lower.includes(region.nominativeRegionName))
                if (region) {
                    const regex = new RegExp(`(${region.genitiveRegionName}|${region.nominativeRegionName})`, 'gi');
                    const result = lower.replace(
                      regex,
                        region.nominativeRegionName.charAt(0).toUpperCase() + region.nominativeRegionName.slice(1)
                    ).trim()
                    return result.includes('обл')
                        ? result
                        : result + ' обл.'
                }
                return part
            }
        )
  
      const without = processed.filter(part => !part.includes('обл.'))
      const contain = processed.filter(part => part.includes('обл.'))

      return [...without, ...contain].join(', ')
}