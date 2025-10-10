export function trimExtraSpacesAndLines(text) {
    return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n') + '\n';
}

export function removeExtraSpaces(text) {
    return text.split('\n')
    .map(line => line.trim().replace(/\s+/g, ' '))
    .join('\n');
}

export function normalizeQuotes(text) {
    let standardized = text
        .replace(/[„“”]/g, '"')
        .replace(/[‘’‚‹›]/g, "'")
        .replace(/''/g, '"')
        .replace(/""/g, '"');

    let result = '';
    let quoteStack = [];

    for (let i = 0; i < standardized.length; i++) {
        const char = standardized[i];

        if (char === '"') {
            if (quoteStack.length % 2 === 0) {
                result += quoteStack.length === 0 ? '«' : '„';
            } else {
                result += quoteStack.length === 1 ? '»' : '“';
            }
            quoteStack.push('"');
        } else if (char === "'") {
            result += '’';
        } else {
            result += char;
        }

        if (quoteStack.length >= 2 && quoteStack[quoteStack.length - 1] === '"' && quoteStack[quoteStack.length - 2] === '"') {
            quoteStack.pop();
            quoteStack.pop();
        }
    }

    return result;
}

export function normalizeApostrophes(text) {
    const apostropheRegex = /([а-яіїєґА-ЯІЇЄҐ])([ʼ‘’`'])([яюєїЯЮЄЇ])/g;
    const correctedText = text.replace(apostropheRegex, '$1\'$3');
    
    return correctedText;
}

export function useShortDashesOnly(text) {
    const EM_DASH = '\u2014'; 
    const EN_DASH = '\u2013'; 
    const HORIZONTAL_BAR = '\u2015'; 
    const HYPHEN = '\u002D'; 
    return text
        .replaceAll(EM_DASH, HYPHEN)
        .replaceAll(EN_DASH, HYPHEN)
        .replaceAll(HORIZONTAL_BAR, HYPHEN)
}

export function replaceDashesInWords(text) {
    const EM_DASH = '\u2014'; 
    const EN_DASH = '\u2013'; 
    const HORIZONTAL_BAR = '\u2015'; 
    const HYPHEN = '\u002D'; 

    // Замінимо всі тире в середині слів на нормальний дефіс
    return text.replace(
        new RegExp(
            `(?<=[\\p{L}\\p{N}])(?:${EM_DASH}|${EN_DASH}|${HORIZONTAL_BAR})(?=[\\p{L}\\p{N}])`,
            'gu'
        ),
        HYPHEN
    );
}

export function replaceSimilarChars(text, direction = 'auto') {
    const cyrillicToLatinMap = {
        'а': 'a',
        'е': 'e',
        'і': 'i',
        'у': 'y',
        'о': 'o',
        'р': 'p',
        'с': 'c',
        'х': 'x',
        'А': 'A',
        'В': 'B',
        'Е': 'E',
        'І': 'I',
        'К': 'K',
        'М': 'M',
        'Н': 'H',
        'О': 'O',
        'Р': 'P',
        'С': 'C',
        'Т': 'T',
        'Х': 'X',
        'У': 'Y'
    };
    const latinToCyrillicMap = {
        'a': 'а',
        'e': 'е',
        'i': 'і',
        'y': 'у',
        'o': 'о',
        'p': 'р',
        'c': 'с',
        'x': 'х',
        'A': 'А',
        'B': 'В',
        'E': 'Е',
        'I': 'І',
        'K': 'К',
        'M': 'М',
        'H': 'Н',
        'O': 'О',
        'P': 'Р',
        'C': 'С',
        'T': 'Т',
        'X': 'Х',
        'Y': 'У'
    };

    if (!text)
        return '';
    let result = '';
    let mapToUse;

    if (direction === 'auto') {
        const hasCyrillic = /[а-яА-ЯіІїЇєЄґҐ]/.test(text);
        mapToUse = hasCyrillic ?  latinToCyrillicMap : cyrillicToLatinMap;
    } else {
        mapToUse = direction === 'toLatin' ? cyrillicToLatinMap : latinToCyrillicMap;
    }

    for (let char of text) {
        result += mapToUse[char] || char;
    }
    return result;
}

export function fixSpaces(text) {
    return text
        .replace(/([(\[«„“"»])\s+/g, '$1')
        .replace(/\s+([)\]»„“"»])/g, '$1')
        .replace(/([,.:;!?])(?=\S)/g, '$1 ')
        .replace(/\s+([,.:;!?])/g, '$1');
}

function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function normalizePhones (text) {
    const regex = /(?:\+?3\d(?:[()\s-]*\d){10}|\b3\d(?:[()\s-]*\d){10}|\b8\d(?:[()\s-]*\d){9}|\b0\d(?:[()\s-]*\d){8})/g;
    const phones = text.match(regex)
    if (!phones) {
        return text
    }
    const formattedPhones = phones.map(phone => {
        let clearPhone = phone.replace(/\D/g, '')
        if (clearPhone.startsWith('38')) {
            clearPhone = `\+${clearPhone}`
        }
        if (clearPhone.startsWith('80')) {
            clearPhone = `\+3${clearPhone}`
        }
        if (clearPhone.startsWith('0')) {
            clearPhone = `\+38${clearPhone}`
        }
        return {
            phone,
            clearPhone: clearPhone.length === 13 ? clearPhone : phone
        }
    })

    const result = formattedPhones.reduce((acc, item) => {
        if(item.phone.startsWith('+') || item.phone.startsWith('(')) {
           return  acc.replace(item.phone, item.clearPhone)
        }
        return acc.replace(new RegExp(`\\b${escapeRegExp(item.phone)}\\b`, 'g'), item.clearPhone)
    }, text).replace(/\++/g, '+');

    return result
}
  
export function splitConsecutivePhoneNumbers(text) {
    const regex = /\+[1-9]\d{6,14}/g;

    const normalizedText = normalizePhones(text)

    return normalizedText.replace(
      new RegExp(`(${regex.source})([\\s\\W]+)(?=${regex.source})`, "g"),
      "$1\n"
    );
}

export function removeQuotes(text) {
    if (typeof text !== 'string') {
        return text;
    }
    
    return text.replace(/['"`«»„“”“‘’‹›〝〞〟＂]/g, '');
}

export function removeLineBreaks(text) {
    if (!text) return '';
    return text.replace(/\r?\n|\r/g, ' ').trim();
}

export function removeBrackets(text) {
    if (typeof text !== 'string') {
      return text;
    }
    
    let result = text.replace(/\s*[()\[\]{}<>]\s*/g, ' ');
    
    return removeExtraSpaces(result);
}

export function removePunctuation(text) {
    if (typeof text !== 'string') {
      return '';
    }
    
    return removeExtraSpaces(text.replace(/[.,;:!?]/g, ''));
}

