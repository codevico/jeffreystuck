// Every established character, each having their own color, handle and initials.
export const characters = {
    EPSTEIN: { color: 'blue', handle: 'jeeVacation', initials: 'JV' },
    GMAX: { color: 'darkviolet', handle: 'maxwellHill', initials: 'MH' },
    KATHY: { color: 'violet', handle: 'kathyRuemmler', initials: 'KR' },
    THIEL: { color: 'red', handle: 'peterThiel', initials: 'PT' },
    BANNON: { color: 'brown', handle: 'steveBannon', initials: 'SB' },
    CHOMSKY: { color: 'darkgreen', handle: 'noamChomsky', initials: 'NC' },
    THOMAS_LANDON: { color: 'orange', handle: 'thomasLandon', initials: 'TL' },
}

// Emails don't have consistent names for senders so we use this map to point one or more display names to the person they're referring to.
const charactersMap = {
    'jeffrey e.': characters.EPSTEIN,
    'jeffrey epstein': characters.EPSTEIN,
    'epstein': characters.EPSTEIN,
    'j': characters.EPSTEIN,
    'j j': characters.EPSTEIN,
    '<jeevacation@gmail.com>': characters.EPSTEIN,
    'jeevacation@gmail.com': characters.EPSTEIN,
    '<jeevacation>': characters.EPSTEIN,
    'gmax': characters.GMAX,
    'g maxwell': characters.GMAX,
    'kathy ruemmler': characters.KATHY,
    'peter thiel': characters.THIEL,
    'steve bannon': characters.BANNON,
    'bannon': characters.BANNON,
    'noam chomsky': characters.CHOMSKY,
    'thomas jr., landon': characters.THOMAS_LANDON
}

export const getCharacter = (name) => {
    return charactersMap[name?.replaceAll(/[█<>]/g, '')?.trim()?.toLowerCase()]
}