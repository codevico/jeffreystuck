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
export const charactersMap = {
    'jeffrey E.': characters.EPSTEIN,
    'Jeffrey Epstein': characters.EPSTEIN,
    'J': characters.EPSTEIN,
    'J J': characters.EPSTEIN,
    '<jeevacation@gmail.com>': characters.EPSTEIN,
    'Gmax': characters.GMAX,
    'gmax': characters.GMAX,
    'Kathy Ruemmler': characters.KATHY,
    'Peter Thiel': characters.THIEL,
    'Steve Bannon': characters.BANNON,
    'Noam Chomsky': characters.CHOMSKY,
    'Thomas Jr., Landon': characters.THOMAS_LANDON
}