export function keywordChecker(text, keywords) {
    const clearTextArr = text?.replaceAll(',', ' ')
        .replaceAll('.', ' ')
        .replaceAll('!', ' ')
        .replaceAll('?', ' ')
        .split(' ')
        .filter(word => word)
    
    return !!keywords.find(word => clearTextArr.includes(word))
}