import { getCharacter } from './characters'
import emails from './data/emails.json' with { type: 'json' }
import messages from './data/messages.json' with { type: 'json' }

const relevantData = {}
for (const entry of Object.entries(emails)) {
    // Exclude empty senders, etc.
    const threadId = entry[0]
    const thread = entry[1]
    if (!(thread.thread.latest_sender || thread.thread.latest_sender_name || thread.thread.latest_sender_email)) {
        continue
    }
    relevantData[threadId] = thread
}

// iMessage threads
for (const entry of Object.entries(messages)) {
    const threadId = entry[0]
    const messages = entry[1]
    relevantData[threadId] = {
        thread: {
            messages: messages.map(message => ({
                sender_name: message.author.replace('(?)', '').trim(),
                sent_at: message.timestamp,
                content_markdown: message.text
            }))
        }
    }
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
        date: email.sent_at ? new Date(email.sent_at.replaceAll(/[\[\]]/g, '')) : null
    }
}

function randomPick(array) {
    return array[Math.floor(Math.random() * array.length)]
}

export function getRandomThreadId() {
    return randomPick(relevantThreadIds)
}

export function getAllThreadIds() {
    return relevantThreadIds
}

export function getThreadByDocId(docId) {
    const thread = relevantData[docId]
    return thread.thread.messages.sort((a, b) => new Date(a.sent_at) - new Date(b.sent_at)).map(email => transformEmail(email))
}