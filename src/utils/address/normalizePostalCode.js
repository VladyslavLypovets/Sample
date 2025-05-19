export function normalizePostalCode(address) {
    // Шукаємо 5-значне число в тексті
    const postalCodeMatch = address.match(/(^|\s)(\d{5})(,?\s|$)/);
    
    if (!postalCodeMatch) {
      // Якщо 5-значного коду не знайдено, повертаємо оригінальний адрес
      return address;
    }
  
    const postalCode = postalCodeMatch[2];
    const originalPostalCodeWithSeparators = postalCodeMatch[0]; // включає пробіли/коми навколо
    
    // Видаляємо поштовий код з оригінальної позиції
    let newAddress = address.replace(originalPostalCodeWithSeparators, ' ');
    
    // Видаляємо зайві пробіли та коми, що могли утворитися після видалення
    newAddress = newAddress
      .replace(/\s+,/g, ',') // пробіли перед комами
      .replace(/,\s*,/g, ',') // подвійні коми
      .replace(/\s+/g, ' ') // множинні пробіли
      .trim();
    
    // Додаємо поштовий код в кінець з комою перед ним
    return `${newAddress}, ${postalCode}`.replaceAll(' ,', ',').replace(/[,]{1,}/g, ',').replace(/[\s]{1,}/g, ' ').trim();
  }