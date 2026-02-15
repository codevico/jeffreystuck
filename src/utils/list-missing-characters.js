import data from '../lib/data/emails.json' with { type: 'json' }
import { getCharacter } from '../lib/characters.js'

console.log('Searching for missing characters...')

const missingCharacters = new Set()

for (const element of Object.values(data)) {
    for (const email of element.thread.messages) {
        const name = (email.sender_name || email.sender || email.sender_email)?.trim()?.toLowerCase() || ''
        if (!name || missingCharacters.has(name)) continue
        if(!getCharacter(name)) {
            missingCharacters.add(`${name}${email.sender_email?.includes('@') ? ` (${email.sender_email})` : ''}`)
        }
    }
}

const array = [...missingCharacters]
array.sort()

console.log(array.filter(string => string?.includes('chom')))