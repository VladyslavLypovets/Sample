export function normalizeCountryName(address) {
    const lower = address.toLowerCase()
    if(lower.includes('україна')) {
        let str = `${address.replace(/україна/gi, '')}, Україна`
        if (str[0] === ','){
            str = str.slice(1)
        }
        return str.replaceAll(', ,', ',').trim()
    }
    return address
}