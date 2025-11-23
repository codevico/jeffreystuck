import data from './data/emails.json' with { type: 'json' }

export const threadIds = [...new Set(data.emails.map(email => email.doc_id))]

export const characters = {
    EPSTEIN: { color: 'blue', handle: 'jeeVacation', initials: 'JV' },
    GMAX: { color: 'darkviolet', handle: 'maxwellHill', initials: 'MH' },
    KATHY: { color: 'violet', handle: 'kathyRuemmler', initials: 'KR' },
    THIEL: { color: 'red', handle: 'peterThiel', initials: 'PT' },
    BANNON: { color: 'brown', handle: 'steveBannon', initials: 'SB' },
    CHOMSKY: { color: 'darkgreen', handle: 'noamChomsky', initials: 'NC' },
    THOMAS_LANDON: { color: 'orange', handle: 'thomasLandon', initials: 'TL' },
}

const charactersMap = {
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

function removeSignature(text) {
    return text.split('--')[0].split('***')[0].split('Sent from my')[0]
}

function parseEmailText(text) {
    return removeSignature(text)
}

function transformEmail(email) {
    let character = charactersMap[email.sender_name] || charactersMap[email.sender]
    if (!character) {
        //throw new Error('No character defined for sender ' + email.sender_name)
        //Default character
        const nameParts = email.sender_name.split(/ (.*)/).filter(Boolean)
        character = {
            color: 'black',
            name: email.sender_name,
            handle: email.sender_name,
            initials: nameParts.length > 1 ? (nameParts[0]?.[0]?.toUpperCase() + nameParts[1]?.[0]?.toUpperCase()) : (nameParts[0]?.[0]?.toUpperCase() + nameParts[0]?.[nameParts[0]?.length - 1]?.toUpperCase()) || ''
        }
    }
    return {
        ...email,
        from: character,
        text: parseEmailText(email.content_markdown),
        date: new Date(email.sent_at)
    }
}

function randomPick(array) {
    return array[Math.floor(Math.random() * array.length)]
}

export function getRandomThreadId() {
    return randomPick(threadIds)
}

export function getThreadByDocId(docId) {
    const emails = data.emails.filter(email => email.doc_id === docId)
    return emails.sort((a, b) => new Date(a.sent_at) - new Date(b.sent_at)).map(email => transformEmail(email))
}