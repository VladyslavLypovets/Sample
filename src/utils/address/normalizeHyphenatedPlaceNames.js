const hyphenatedPlaceNames = [
    {
    "id": 1,
    "genitiveName": "білгорода-дністровського",
    "secondGenitiveName": "білгородадністровського",
    "thirdGenitiveName": "білгорода дністровського",
    "nominativeName": "Білгород-Дністровський",
    "addressType": "м."
    },
    {
    "id": 2,
    "genitiveName": "білгород-дністровського",
    "secondGenitiveName": "білгороддністровського",
    "thirdGenitiveName": "білгород дністровського",
    "nominativeName": "Білгород-Дністровський",
    "addressType": "р-н"
    },
    {
    "id": 3,
    "genitiveName": "кам'янця-подільського",
    "secondGenitiveName": "камянця-подільського",
    "thirdGenitiveName": "кам'янцяподільського",
    "fourthGenitiveName": "кам'янця подільського",
    "nominativeName": "Кам'янець-Подільський",
    "addressType": "м."
    },
    {
    "id": 4,
    "genitiveName": "кам'янець-подільського",
    "secondGenitiveName": "камянець-подільського",
    "thirdGenitiveName": "кам'янецьподільського",
    "fourthGenitiveName": "кам'яець подільського",
    "nominativeName": "Кам'янець-Подільський",
    "addressType": "р-н"
    },
    {
    "id": 5,
    "genitiveName": "каменя-каширського",
    "secondGenitiveName": "каменякаширського",
    "thirdGenitiveName": "каменя каширського",
    "nominativeName": "Камінь-Каширський",
    "addressType": "м."
    },
    {
    "id": 6,
    "genitiveName": "камінь-каширського",
    "secondGenitiveName": "камінькаширського",
    "thirdGenitiveName": "камінь каширського",
    "nominativeName": "Камінь-Каширський",
    "addressType": "р-н"
    },
    {
    "id": 7,
    "genitiveName": "могилева-подільського",
    "secondGenitiveName": "могилеваподільського",
    "thirdGenitiveName": "могилева подільського",
    "nominativeName": "Могилів-Подільський",
    "addressType": "м."
    },
    {
    "id": 8,
    "genitiveName": "могилів-подільського",
    "secondGenitiveName": "могилівподільського",
    "thirdGenitiveName": "могилів подільського",
    "nominativeName": "Могилів-Подільський",
    "addressType": "р-н"
    },
    {
    "id": 9,
    "genitiveName": "новограда-волинського",
    "secondGenitiveName": "новоградаволинського",
    "thirdGenitiveName": "новограда волинського",
    "nominativeName": "Новоград-Волинський",
    "addressType": "м."
    },
    {
    "id": 10,
    "genitiveName": "новоград-волинського",
    "secondGenitiveName": "новоградволинського",
    "thirdGenitiveName": "новоград волинського",
    "nominativeName": "Новоград-Волинський",
    "addressType": "р-н"
    },
    {
      "id": 11,
      "genitiveName": "білгород-дністровський",
      "secondGenitiveName": "білгороддністровський",
      "thirdGenitiveName": "білгород дністровський",
      "nominativeName": "Білгород-Дністровський",
      "addressType": null
    },
    {
      "id": 12,
      "genitiveName": "кам'янець-подільський",
      "secondGenitiveName": "камянець-подільський",
      "thirdGenitiveName": "кам'янецьподільський",
      "nominativeName": "Кам'янець-Подільський",
      "addressType": null
      },
      {
      "id": 13,
      "genitiveName": "камінь-каширський",
      "secondGenitiveName": "камінькаширський",
      "thirdGenitiveName": "камінь каширський",
      "nominativeName": "Камінь-Каширський",
      "addressType": null
      },
      {
      "id": 14,
      "genitiveName": "могилів-подільський",
      "secondGenitiveName": "могилівподільський",
      "thirdGenitiveName": "могилів подільський",
      "nominativeName": "Могилів-Подільський",
      "addressType": null
      },
      {
      "id": 15,
      "genitiveName": "новоград-волинський",
      "secondGenitiveName": "новоградволинський",
      "thirdGenitiveName": "новоград волинський",
      "nominativeName": "Новоград-Волинський",
      "addressType": null
      },
];

export function normalizeHyphenatedPlaceNames(text) {
  
    // Крок 1: Заміна genitiveName на nominativeName з додаванням addressType
    let normalizedText = ` ${text} `
      .replaceAll(' - ', '-');
    hyphenatedPlaceNames.forEach(item => {
      const regex = new RegExp(`(\\b|\\s)(м\\.\\s*)?(р-н\\s*)?(${item.genitiveName}|${item.secondGenitiveName}|${item.thirdGenitiveName})(\\s*м\\.)?(\\s*р-н)?`, 'gi');
      let replaceParts = []
      normalizedText = normalizedText.replace(regex, (match, p1, p2, p3) => {
        const prefix = p1 === ' ' ? ' ' : '';
        const suffix = p3?.match(/^[,\s]/) ? p3 : (p3 === '' ? '' : ', ');
        const lowerMatch = match.toLowerCase()
        const includePlaceMark = lowerMatch.includes('р-н') || lowerMatch.includes('м.')
        if (includePlaceMark) {
          replaceParts.push(`${prefix}${lowerMatch.includes('м.') ? 'м. ' : ''}${item.nominativeName} ${lowerMatch.includes('р-н') ? 'р-н' : ''}${suffix}`)
          return ','
        }

        if (item.addressType === 'м.') {
          const hasM = match.toLowerCase().includes('м.');
          const replacement = hasM ? item.nominativeName : `м. ${item.nominativeName}`;
          replaceParts.push(`${prefix}${replacement}${suffix}`)
          return ''
        } else if (item.addressType === 'р-н') {
          const hasRn = match.toLowerCase().includes('р-н');
          const replacement = hasRn ? item.nominativeName : `${item.nominativeName} р-н,`;
          replaceParts.push(`${prefix}${replacement}${suffix}`)
          return ','
        } else if (item.addressType === null){
          return `${prefix}${item.nominativeName}${suffix}`
        }
        replaceParts.push(match);
        return ''
      });
      replaceParts.forEach(replacePart => {
        normalizedText = `${replacePart.includes('м.') ? replacePart + ', ' : ''}${normalizedText}${replacePart.includes('р-н') ? ', ' + replacePart : ''}`
      })
    });

    let result = normalizedText
    const length = result.length
    if (result[length - 1] === ',') {
      result = result.slice(0, length - 1)
    }
    if (result[0] === ',') {
      result = result.slice(1)
    }
  
  return result.replaceAll(' ,', ',').replace(/[,]{1,}/g, ',').replace(/[\s]{1,}/g, ' ').trim();
  
};