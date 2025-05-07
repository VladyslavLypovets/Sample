export function convertMultiLetterUpperCaseToLower(str) {
    const words = str.split(' ')
    return words
        .map(word => word === word.toUpperCase() && /[А-ЯҐЄІЇ]{2,}/u.test(word) ? word.toLowerCase() : word)
        .join(' ')
}
      