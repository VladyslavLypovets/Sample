const hyphenatedPlaceNames = [
    {
    "id": 1,
    "genitiveName": "білгорода-дністровського",
    "nominativeName": "Білгород-Дністровський",
    "addressType": "м."
    },
    {
    "id": 2,
    "genitiveName": "білгород-дністровського",
    "nominativeName": "Білгород-Дністровський",
    "addressType": "р-н"
    },
    {
    "id": 3,
    "genitiveName": "кам'янця-подільського",
    "nominativeName": "Кам'янець-Подільський",
    "addressType": "м."
    },
    {
    "id": 4,
    "genitiveName": "кам'янець-подільського",
    "nominativeName": "Кам'янець-Подільський",
    "addressType": "р-н"
    },
    {
    "id": 5,
    "genitiveName": "каменя-каширського",
    "nominativeName": "Камінь-Каширський",
    "addressType": "м."
    },
    {
    "id": 6,
    "genitiveName": "камінь-каширського",
    "nominativeName": "Камінь-Каширський",
    "addressType": "р-н"
    },
    {
    "id": 7,
    "genitiveName": "могилева-подільського",
    "nominativeName": "Могилів-Подільський",
    "addressType": "м."
    },
    {
    "id": 8,
    "genitiveName": "могилів-подільського",
    "nominativeName": "Могилів-Подільський",
    "addressType": "р-н"
    },
    {
    "id": 9,
    "genitiveName": "новограда-волинського",
    "nominativeName": "Новоград-Волинський",
    "addressType": "м."
    },
    {
    "id": 10,
    "genitiveName": "новоград-волинського",
    "nominativeName": "Новоград-Волинський",
    "addressType": "р-н"
    }
];

export function normalizeHyphenatedPlaceNames(text) {
  
    // Крок 1: Заміна genitiveName на nominativeName з додаванням addressType
    let normalizedText = text;
    hyphenatedPlaceNames.forEach(item => {
      const regex = new RegExp(`(\\b|\\s)(м\\.\\s*)?(р-н\\s*)?(${item.genitiveName})(\\s*м\\.)?(\\s*р-н)?`, 'gi');
      normalizedText = normalizedText.replace(regex, (match, p1, p2, p3) => {
        const prefix = p1 === ' ' ? ' ' : '';
        const suffix = p3?.match(/^[,\s]/) ? p3 : (p3 === '' ? '' : ', ');
        
        if (item.addressType === 'м.') {
          const hasM = match.toLowerCase().includes('м.');
          const replacement = hasM ? item.nominativeName : `м. ${item.nominativeName}`;
          return `${prefix}${replacement}${suffix}`;
        } else if (item.addressType === 'р-н') {
          const hasRn = match.toLowerCase().includes('р-н');
          const replacement = hasRn ? item.nominativeName : `${item.nominativeName} р-н`;
          return `${prefix}${replacement}${suffix}`;
        }
        return match;
      });
    });
  
    
    
    return normalizedText;
  };
  
//   const inputText = "Хмельницька обл., кам'янця-подільського, просп. Грушевського, 2/7";
//   const normalizedText = normalizeHyphenatedPlaceNames(inputText, hyphenatedPlaceNames);
//   console.log(normalizedText);