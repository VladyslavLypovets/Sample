export function capitalizePartAfterDash(address) {
    const regex = new RegExp(/([а-яґєії]{3,})(-)([а-яґєії]{3,})/, 'gi')
    return address.replace(regex, (match) => {
        const [first, second] = match.split('-')
        return `${first}-${second[0].toUpperCase()}${second.slice(1)}`
    })
}