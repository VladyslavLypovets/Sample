export function keywordChecker(text, keywords) {
    // Перевіряємо, чи keywords є масивом і не є порожнім
    if (!Array.isArray(keywords) || keywords.length === 0) {
      return false;
    }
  
    // Обробка тексту
    const clearTextArr = String(text || '')
      .replaceAll(/[,\.!?]/g, ' ')
      .split(/\s+/)
      .filter(word => word);
  
    // Перевірка наявності хоча б одного ключового слова
    return keywords.some(word => clearTextArr.includes(word));
  }