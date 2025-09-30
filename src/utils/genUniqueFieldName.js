export function genUniqueFieldName(prefix = 'field') {
    const timestamp = Date.now().toString(36)
    const randoms = Array.from(crypto.getRandomValues(new Uint32Array(3)))
      .map(n => n.toString(36))
      .join('')
    return `${prefix}_${timestamp}_${randoms}`
  }