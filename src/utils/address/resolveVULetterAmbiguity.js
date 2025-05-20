export function resolveVULetterAmbiguity (address) {
    address = address.replace(/\s([ву])\s(м\.|с-ще)/gi, (match, p1, p2, p3) => {
        return ', ' + p2;
    });
    address = address.replace(/(\d{1,3})\s([вуВУ])([\.,;!? ])/g, (match, p1, p2, p3) => {
        return p1 + p2.toLowerCase() + (p3 || '');
    });
    const searchLetters = ['в', 'у']
    return address.split(' ').filter(word => !searchLetters.includes(word.toLowerCase())).join(' ')
}