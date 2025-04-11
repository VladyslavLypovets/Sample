export function keywordChecker(text, keywords) {
    // Перевіряємо, чи keywords є масивом і не є порожнім
    if (!Array.isArray(keywords) || keywords.length === 0) {
      return false;
    }
    
    const textLower = text.toLowerCase()
  
    // Перевірка наявності хоча б одного ключового слова
    return keywords.some(word => {
      const wordLower = word.toLowerCase()
      return textLower.includes(wordLower)
    });
  }