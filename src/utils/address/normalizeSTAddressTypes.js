export function normalizeSTAddressTypes(address) {
    return address.split(' ')
        // додаєм пробіл в таких випадках ст.Галицька
        .map(word => {
            const lower = word.toLocaleLowerCase()
            if (lower === 'ст' || lower === 'ст.') {
                return lower
            } else if(word.toLocaleLowerCase().startsWith('ст.')) {
                return `ст. ${word.slice(3, word.length)}`
            }
            return word
        })
        .join(' ')
}