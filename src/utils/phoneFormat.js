export function formatPhonePretty(phone) {
    const digits = phone.replace(/\D/g, '');

    if (digits.length !== 12) return phone;

    const code = digits.slice(2, 5);
    const part1 = digits.slice(5, 8);
    const part2 = digits.slice(8, 10);
    const part3 = digits.slice(10, 12);

    return `+38 (${code}) ${part1} ${part2} ${part3}`;
}
export function formatPhoneSimple(phone) {
    const digits = phone.replace(/\D/g, '');
    return `+${digits}`;
}