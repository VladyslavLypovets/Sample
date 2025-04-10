export function trimExtraSpacesAndLines(text) {
    return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n') + '\n';
}

export function removeExtraSpaces(text) {
    return text.split('\n')
    .map(line => line.trim().replace(/\s+/g, ' '))
    .join('\n');
}