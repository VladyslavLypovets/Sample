import { unitMap } from '@/utils/unitMap'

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

// export function normalizeUnits(
//     text,
//     spacing= 'keep'
//   ) {
//     if (!text || typeof text !== 'string') return text ?? '';
  
//     let normalized = text;
  
//     // 🔹 Готуємо список одиниць до пошуку
//     const unitKeys = Object.keys(unitMap)
//       .sort((a, b) => b.length - a.length)
//       .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  
//     // 🔹 Будуємо regex: число + одиниця
//     // Дозволяє формати: 10, 10.5, 10,5 і складені одиниці типу "м3/см2"
//     const pattern = new RegExp(
//       `(?<=\\b\\d+[\\d.,]*)\\s*(${unitKeys.join('|')})(?=\\b|\\.|,|\\s|/|$)`,
//       'giu'
//     );
  
//     normalized = normalized.replace(pattern, (match) => {
//       const lower = match.toLowerCase();
//       const replacement = unitMap[lower];
//       if (!replacement) return match; // якщо не знайдено — не змінюємо
  
//       switch (spacing) {
//         case 'add':
//           return ` ${replacement}`;
//         case 'remove':
//           return `${replacement}`;
//         default:
//           // keep: залишаємо пробіл, якщо був
//           return match.startsWith(' ') ? ` ${replacement}` : `${replacement}`;
//       }
//     });
  
//     // 🔹 Другий прохід — окремо для складених одиниць типу "м3/см2"
//     // Напр., 5м3/см2 → 5 м³/см²
//     const compoundPattern = new RegExp(
//       `(?<=\\b\\d+[\\d.,]*)\\s*(${unitKeys.join('|')}(?:\\s*/\\s*${unitKeys.join('|')})+)`,
//       'giu'
//     );
  
//     normalized = normalized.replace(compoundPattern, (match) => {
//       // замінюємо кожну одиницю окремо в складеній частині
//       return match.replace(new RegExp(unitKeys.join('|'), 'giu'), (unit) => {
//         const lower = unit.toLowerCase();
//         return unitMap[lower] || unit;
//       });
//     });
  
//     return normalized;
//   }



export function normalizeUnits(input, spacing = 'keep') {
    if (typeof input !== 'string' || !input) return input ?? ''

    let text = input
    const units = Object.keys(unitMap)
        .sort((a, b) => b.length - a.length)
        .map(u => u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .join('|');

    
    const numberRegex = new RegExp(
        // `(?<=(?:^|\\s)\\d+[\\d.,]*)\\s*(${units})(?=[\\b.,\\s/]|$)`,
        `(?<=(?:^|\\s)\\d+[\\d.,]*)\\s*(${units})(?=\\b|[.,\\s/)\"])`,
        'giu'
        )
    const slashRegex = new RegExp(
        `(?<=/)\\s*(${units})(?=[\\b.,\\s/)""]|$)`,
        'giu'
      )
    text = text.replace(numberRegex, (m, unit) => {
        const mapped = unitMap[unit.toLowerCase()]
        if (!mapped) return m
        if (spacing === 'add') return ` ${mapped}`
        if (spacing === 'remove') return mapped
        return m.startsWith(' ') ? ` ${mapped}` : mapped
    })
    text = text.replace(slashRegex, (m, unit) => {
        const mapped = unitMap[unit.toLowerCase()]
        return m.startsWith(' ') ? ` ${mapped}` : mapped
    })

    return text
}
