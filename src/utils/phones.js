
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
  
export function splitConsecutivePhones(text) {
    const regex = /\+[1-9]\d{6,14}/g;

    const normalizedText = normalizePhones(text)

    return normalizedText.replace(
      new RegExp(`(${regex.source})([\\s\\W]+)(?=${regex.source})`, "g"),
      "$1\n"
    );
}

export function getPhones(text) {
    const normalizedText = normalizePhones(text)
    const regex = /\+[1-9]\d{6,14}/g
    const phones = normalizedText.match(regex) || []
    return [...new Set(phones)]
  }