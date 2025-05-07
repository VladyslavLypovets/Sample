const unclearPlaceNames = [
    {
      "id": 1,
      "genitiveName": "кропивницького",
      "nominativeName": "Кропивницький"
    },
    {
      "id": 2,
      "genitiveName": "хмельницького",
      "nominativeName": "Хмельницький"
    }
  ];

  export function normalizeUnclearPlaceNames(text) {
    if (!text) return text;
  
    // Крок 1: Заміна genitiveName на nominativeName
    let normalizedText = text;
    unclearPlaceNames.forEach(place => {
      const regex = new RegExp(place.genitiveName, 'gi');
      normalizedText = normalizedText.replace(regex, place.nominativeName);
    });
  
    // Крок 3: Переміщення міст і районів
    const parts = normalizedText.split(',').map(part => part.trim());
    let cities = [];
    let districts = [];
    let otherParts = [];
  
    // Аналізуємо кожну частину адреси
    parts.forEach(part => {
      let isCity = false;
      let isDistrict = false;
  
      // Перевіряємо чи це місто
      unclearPlaceNames.forEach(place => {
        const cityPattern = new RegExp(`^м\\.\\s*${place.nominativeName}$`, 'i');
        if (cityPattern.test(part)) {
          cities.push(`м. ${place.nominativeName.charAt(0).toUpperCase() + place.nominativeName.slice(1)}`);
          isCity = true;
        }
      });
  
      // Перевіряємо чи це район
      if (!isCity) {
        unclearPlaceNames.forEach(place => {
          const districtPattern = new RegExp(`^${place.nominativeName}\\s*р-н$`, 'i');
          if (districtPattern.test(part)) {
            districts.push(`${place.nominativeName.charAt(0).toUpperCase() + place.nominativeName.slice(1)} р-н`);
            isDistrict = true;
          }
        });
      }
  
      // Якщо не місто і не район - додаємо до інших частин
      if (!isCity && !isDistrict) {
        otherParts.push(part);
      }
    });
  
    // Складаємо результат
    let resultParts = [];
    
    // Додаємо міста на початок
    if (cities.length > 0) {
      resultParts = resultParts.concat(cities);
    }
    
    // Додаємо інші частини
    resultParts = resultParts.concat(otherParts);
    
    // Додаємо райони в кінець
    if (districts.length > 0) {
      resultParts = resultParts.concat(districts);
    }
  
    // Об'єднуємо всі частини
    normalizedText = resultParts.join(', ');
  
    return normalizedText;
  }