// The character references of an answer as CommonMark reads them (section 2.5): `&`, a name and `;`, `&#`, one to
// seven decimal digits and `;`, or `&#x`, one to six hexadecimal digits and `;`. HTML also reads some names without
// their semicolon, which CommonMark does not, so `&copy` stays as written. Models copy references from the HTML of
// tool results, as `&amp;` in a link's address or `&nbsp;` in a price, and the module shows the characters they
// stand for. Code keeps them as written, which answerInline.ts sees to.

// The names read: the 252 of HTML 4.01 and every name of https://html.spec.whatwg.org/entities.json whose characters
// are all ASCII, as `&apos;` and `&sol;`. Pages and models write these; the other names of the 2,125 in the table,
// such as `&ClockwiseContourIntegral;`, would add about 29 KB to the Web Components script for text no answer
// holds. A name left out stays as written, as every name did before. Characters that draw nothing are escaped.
const NAMED: Record<string, string> = {
  Aacute: 'Á', aacute: 'á', Acirc: 'Â', acirc: 'â', acute: '´', AElig: 'Æ', aelig: 'æ', Agrave: 'À', agrave: 'à',
  alefsym: 'ℵ', Alpha: 'Α', alpha: 'α', AMP: '&', amp: '&', and: '∧', ang: '∠', apos: '\'', Aring: 'Å', aring: 'å',
  ast: '*', asymp: '≈', Atilde: 'Ã', atilde: 'ã', Auml: 'Ä', auml: 'ä', bdquo: '„', Beta: 'Β', beta: 'β', brvbar: '¦',
  bsol: '\\', bull: '•', cap: '∩', Ccedil: 'Ç', ccedil: 'ç', cedil: '¸', cent: '¢', Chi: 'Χ', chi: 'χ', circ: 'ˆ',
  clubs: '♣', colon: ':', comma: ',', commat: '@', cong: '≅', copy: '©', crarr: '↵', cup: '∪', curren: '¤', Dagger: '‡',
  dagger: '†', dArr: '⇓', darr: '↓', deg: '°', Delta: 'Δ', delta: 'δ', DiacriticalGrave: '`', diams: '♦', divide: '÷',
  dollar: '$', Eacute: 'É', eacute: 'é', Ecirc: 'Ê', ecirc: 'ê', Egrave: 'È', egrave: 'è', empty: '∅', emsp: '\u2003',
  ensp: '\u2002', Epsilon: 'Ε', epsilon: 'ε', equals: '=', equiv: '≡', Eta: 'Η', eta: 'η', ETH: 'Ð', eth: 'ð',
  Euml: 'Ë', euml: 'ë', euro: '€', excl: '!', exist: '∃', fjlig: 'fj', fnof: 'ƒ', forall: '∀', frac12: '½',
  frac14: '¼', frac34: '¾', frasl: '⁄', Gamma: 'Γ', gamma: 'γ', ge: '≥', grave: '`', GT: '>', gt: '>', hArr: '⇔',
  harr: '↔', Hat: '^', hearts: '♥', hellip: '…', Iacute: 'Í', iacute: 'í', Icirc: 'Î', icirc: 'î', iexcl: '¡',
  Igrave: 'Ì', igrave: 'ì', image: 'ℑ', infin: '∞', int: '∫', Iota: 'Ι', iota: 'ι', iquest: '¿', isin: '∈', Iuml: 'Ï',
  iuml: 'ï', Kappa: 'Κ', kappa: 'κ', Lambda: 'Λ', lambda: 'λ', lang: '⟨', laquo: '«', lArr: '⇐', larr: '←', lbrace: '{',
  lbrack: '[', lceil: '⌈', lcub: '{', ldquo: '“', le: '≤', lfloor: '⌊', lowast: '∗', lowbar: '_', loz: '◊', lpar: '(',
  lrm: '\u200e', lsaquo: '‹', lsqb: '[', lsquo: '‘', LT: '<', lt: '<', macr: '¯', mdash: '\u2014', micro: 'µ',
  midast: '*', middot: '·', minus: '−', Mu: 'Μ', mu: 'μ', nabla: '∇', nbsp: '\u00a0', ndash: '\u2013', ne: '≠',
  NewLine: '\u000a', ni: '∋', not: '¬', notin: '∉', nsub: '⊄', Ntilde: 'Ñ', ntilde: 'ñ', Nu: 'Ν', nu: 'ν', num: '#',
  Oacute: 'Ó', oacute: 'ó', Ocirc: 'Ô', ocirc: 'ô', OElig: 'Œ', oelig: 'œ', Ograve: 'Ò', ograve: 'ò', oline: '‾',
  Omega: 'Ω', omega: 'ω', Omicron: 'Ο', omicron: 'ο', oplus: '⊕', or: '∨', ordf: 'ª', ordm: 'º', Oslash: 'Ø',
  oslash: 'ø', Otilde: 'Õ', otilde: 'õ', otimes: '⊗', Ouml: 'Ö', ouml: 'ö', para: '¶', part: '∂', percnt: '%',
  period: '.', permil: '‰', perp: '⊥', Phi: 'Φ', phi: 'φ', Pi: 'Π', pi: 'π', piv: 'ϖ', plus: '+', plusmn: '±',
  pound: '£', Prime: '″', prime: '′', prod: '∏', prop: '∝', Psi: 'Ψ', psi: 'ψ', quest: '?', QUOT: '"', quot: '"',
  radic: '√', rang: '⟩', raquo: '»', rArr: '⇒', rarr: '→', rbrace: '}', rbrack: ']', rceil: '⌉', rcub: '}', rdquo: '”',
  real: 'ℜ', reg: '®', rfloor: '⌋', Rho: 'Ρ', rho: 'ρ', rlm: '\u200f', rpar: ')', rsaquo: '›', rsqb: ']', rsquo: '’',
  sbquo: '‚', Scaron: 'Š', scaron: 'š', sdot: '⋅', sect: '§', semi: ';', shy: '\u00ad', Sigma: 'Σ', sigma: 'σ',
  sigmaf: 'ς', sim: '∼', sol: '/', spades: '♠', sub: '⊂', sube: '⊆', sum: '∑', sup: '⊃', sup1: '¹',
  sup2: '²', sup3: '³', supe: '⊇', szlig: 'ß', Tab: '\u0009', Tau: 'Τ', tau: 'τ', there4: '∴', Theta: 'Θ', theta: 'θ',
  thetasym: 'ϑ', thinsp: '\u2009', THORN: 'Þ', thorn: 'þ', tilde: '˜', times: '×', trade: '™', Uacute: 'Ú', uacute: 'ú',
  uArr: '⇑', uarr: '↑', Ucirc: 'Û', ucirc: 'û', Ugrave: 'Ù', ugrave: 'ù', uml: '¨', UnderBar: '_', upsih: 'ϒ',
  Upsilon: 'Υ', upsilon: 'υ', Uuml: 'Ü', uuml: 'ü', verbar: '|', vert: '|', VerticalLine: '|', weierp: '℘', Xi: 'Ξ',
  xi: 'ξ', Yacute: 'Ý', yacute: 'ý', yen: '¥', Yuml: 'Ÿ', yuml: 'ÿ', Zeta: 'Ζ', zeta: 'ζ', zwj: '\u200d',
  zwnj: '\u200c',
};
// A reference as CommonMark spells it. Each part of it is bounded, so a line of ampersands is read once.
const REFERENCE = /&(?:#(\d{1,7})|#[xX]([\da-fA-F]{1,6})|([A-Za-z][A-Za-z\d]{0,31}));/g;
const PRINTABLE_ASCII = /^[\x20-\x7e]+$/;
const REPLACEMENT_CHARACTER = '\ufffd';

// The character a numeric reference stands for, and the replacement character for zero, a surrogate or a number
// past Unicode, as CommonMark asks.
function numericCharacter(code: number): string {
  const invalid = code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff);
  return invalid ? REPLACEMENT_CHARACTER : String.fromCodePoint(code);
}

function charactersOf(decimal: string | undefined, hex: string | undefined, name: string | undefined) {
  if (name !== undefined) {
    // Read as an own key, so `&constructor;` finds no inherited function.
    return Object.hasOwn(NAMED, name) ? NAMED[name] : undefined;
  }
  return numericCharacter(decimal !== undefined ? Number.parseInt(decimal, 10) : Number.parseInt(hex ?? '', 16));
}

// A spelling HTML reads as a reference in an attribute and CommonMark does not: a number without its semicolon or
// past seven digits, and one of the few names HTML reads without a semicolon, unless `=`, a letter or a digit
// follows it.
const LOOSE_REFERENCE = /&(?:#(?:[xX][\da-fA-F]|\d)|(?:amp|AMP|lt|LT|gt|GT|quot|QUOT)(?![=\dA-Za-z]))/;

// A link's address, decoded only when the result is the spelling the answer guard reads. The guard decodes an
// address as the browser decodes an attribute, so its decoded spelling differs from CommonMark's wherever HTML reads
// a reference that CommonMark does not or the other way round; a half-decoded address would be a third spelling,
// one the guard never judged, so such an address stays as written, a spelling the guard judges too. A reference to
// a character outside printable ASCII keeps the whole address as written for the same reason: a letter of another
// script decoded in a host would name a host the guard did not read, and the URL parser drops a line feed or a tab.
function decodeAddress(text: string): string {
  let whole = true;
  const decoded = text.replace(REFERENCE, (reference, decimal?: string, hex?: string, name?: string) => {
    const characters = charactersOf(decimal, hex, name);
    if (characters === undefined || !PRINTABLE_ASCII.test(characters)) {
      whole = false;
      return reference;
    }
    return characters;
  });
  return whole && !LOOSE_REFERENCE.test(text.replace(REFERENCE, ' ')) ? decoded : text;
}

/**
 * `text` with its character references decoded, or, for a link's address (`inAddress`), the address decoded when
 * the answer guard reads the same spelling, and as written otherwise.
 */
export function decodeReferences(text: string, inAddress = false): string {
  if (!text.includes('&')) {
    return text;
  }
  if (inAddress) {
    return decodeAddress(text);
  }
  return text.replace(REFERENCE, (reference, decimal?: string, hex?: string, name?: string) => {
    return charactersOf(decimal, hex, name) ?? reference;
  });
}
