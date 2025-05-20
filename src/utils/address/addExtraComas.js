export function addExtraComas(address) {
    const includesWords = ['м.', 'смт', 'с.', 'с-ще', 'просп.', 'бульв.', 'вул.', 'пров.']
    return address
        .split(' ')
        .map(word => {
            if (includesWords.find(item => word.includes(item))) {
                return ', ' + word
            }
            return word
        })
        .join(' ')

}