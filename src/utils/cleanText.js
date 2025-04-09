export function trimExtraSpacesAndLines(text) {
    console.log('triggered')
    return text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n') + '\n';
}

export function removeExtraSpaces(text) {
    return text.trim().replace(/\s+/g, ' ');
}