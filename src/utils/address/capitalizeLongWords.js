import {typesWithDot, typesWithoutDot} from './normalizeAddressTypes'

export function capitalizeLongWords(str) {
    const words = str.split(' ')
    return words
        .map(word => {
            if (word === word.toLowerCase() && /[а-яґєії]{3,}/u.test(word)) {
                const wordWithoutDotAtTheEnd = word.replace(/[.,]{1,}$/, '')
                if(!typesWithDot.includes(wordWithoutDotAtTheEnd) && !typesWithoutDot.includes(wordWithoutDotAtTheEnd)) {
                    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                }
            }
            return word
        })
        .join(' ')
}