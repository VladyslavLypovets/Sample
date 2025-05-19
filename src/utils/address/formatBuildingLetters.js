export function formatBuildingLetters(address) {
    const excluded = ['м', 'с', 'в', 'у'];

    return address.replace(/(\d{1,3})\s([а-яА-ЯіІїЇєЄ])([\.,;!? ])/g, (_, num, letter) => {
        const result = excluded.includes(letter.toLowerCase())
            ? `${num} ${letter},`
            : `${num}${letter.toLowerCase()},`
        return result.replace(/[,]{1,}/g, ',');
    });
}