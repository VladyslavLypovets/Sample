export function removeEmojis(text) {
    return text.replace(/[\p{Emoji}\u200d]+/gu, '');
}

export function replaceEmojis(text, replacement) {
    return Object.keys(replacement).reduce((acc, key) => {
        const val = replacement[key]
        return acc.replaceAll(key, val)
    }, text)
}
