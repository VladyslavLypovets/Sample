export function removePrepositions(address) {
    const prepositions = ['на', 'над', 'під', 'за', 'перед', 'від', 'до', 'біля', 'між', 'через', 'у', 'в', 'з'];
    
    return address.split(' ').filter(word => !prepositions.includes(word.toLowerCase())).join(' ');
}