export function normalizeWordWithOneLetterBeforeDot(address) {
    const exceptions = ['г.буд', 'г.кв-л', 'г.р-н', 'д.буд', 'д.кв-л', 'д.р-н', 'ж.буд', 'ж.кв-л', 'ж.р-н', 'к.буд', 'к.кв-л', 'к.р-н', 'с.буд', 'с.кв-л', 'с.р-н']
    return address
        .split(' ')
        .map(word => {
            if (!word.includes('.') || exceptions.find(exception => word.includes(exception))) {
                return word
            }
            const parts = word.split('.')
            if (parts[0].length === 1 && parts[1].length) {
                return parts.map((part, index) => {
                    if (index === 1) {
                        return part[0].toUpperCase() + part.slice(1)
                    }
                    return part
                })
                .join('.')
            }
            return word
        })
        .join(' ')

}