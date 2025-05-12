export function resolveMSLetterAmbiguity(address) {
  address = address.replace(/(\d{1,3})\s([мсМС])([\.,;!?])?/g, (match, p1, p2, p3) => {
    return p1 + p2.toLowerCase() + (p3 || '');
  });

  address = address.replace(/(^|,\s*|\s)([мсМС])(\s)(?=[^\s])/g, (fullMatch, separator, letter, space) => {
    return separator + ', ' + letter.toLowerCase() + '. ';
  });

  return address;
}