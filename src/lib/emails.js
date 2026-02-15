import { getCharacter } from './characters'
import data from './data/emails.json' with { type: 'json' }

//export const threadIds = [...new Set(data.emails.map(email => email.doc_id))]
export const threadIds = Object.keys(data)

const relevantData = {}
for (const entry of Object.entries(data)) {
    // Exclude empty senders, etc.
    const threadId = entry[0]
    const thread = entry[1]
    if (!(thread.thread.latest_sender || thread.thread.latest_sender_name || thread.thread.latest_sender_email)) {
        continue
    }
    relevantData[threadId] = thread
}
const relevantThreadIds = Object.keys(relevantData)

function removeSignature(text) {
    return text.split('--')[0].split('***')[0].split('Sent from my')[0].split('\nplease note\n')[0].split(/\n*on .+? wrote:\n*/)[0].split(/\n*From:\n*/)[0]
}

function parseEmailText(text) {
    return removeSignature(text)
}

function transformEmail(email) {
    let character = getCharacter(email.sender_name || email.sender || email.sender_email)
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
    return randomPick(relevantThreadIds)
}

export function getThreadByDocId(docId) {
    //const emails = data.emails.filter(email => email.doc_id === docId)
    const emails = data[docId]
    console.log(emails.thread.messages)
    return emails.thread.messages.sort((a, b) => new Date(a.sent_at) - new Date(b.sent_at)).map(email => transformEmail(email))
}