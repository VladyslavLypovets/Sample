export function formatBuildingLetters(address) {
    const excluded = ['м', 'с', 'в', 'у'];

    return address.replace(/(\d{1,3})\s([а-яА-ЯіІїЇєЄ])([\.,;!? ])/g, (match, num, letter) => {
        
        const result = excluded.includes(letter.toLowerCase())
            ? match
            : `${num}${letter.toLowerCase()},`
        return result.replace(/[,]{1,}/g, ',');
    });
}