export function normalizeBuildingLetter(address) {
    return address.replace(/(\d{1,3})(-?)([а-яА-ЯіІїЇєЄґҐ])(?=[\s\.,;!?]|$)/g, (_, num, dash, letter) => {
        return `${num}${letter.toLowerCase()}`;
      });
}