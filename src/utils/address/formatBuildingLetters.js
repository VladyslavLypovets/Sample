export function formatBuildingLetters(address) {
    const excluded = ['м', 'с', 'в', 'у'];

    return address.replace(/(\d{1,3})\s([а-яА-ЯіІїЇєЄ])([\.,;!?])?/g, (_, num, letter) => {
        return excluded.includes(letter.toLowerCase())
            ? `${num} ${letter}`
            : `${num}${letter.toLowerCase()}`;
    });
}

const examples = [
    'вул. Перемоги, 24 А',
    'буд. 10 У',
    'вул. Г Закревського, 85 Т'
]