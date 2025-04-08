export function cleanText(text) {
    console.log('triggered')
    return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n') + '\n';
}