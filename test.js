import data from './src/lib/data/emails.json' with { type: 'json' }
import fs from 'fs'

const threadsToEmails = {}

for (const email of data.emails) {
    if (!threadsToEmails[email.doc_id]) {
        threadsToEmails[email.doc_id] = []
    }
    threadsToEmails[email.doc_id].push(email)
}

console.log(Object.entries(threadsToEmails).filter(entry => entry[1].length > 5).map(entry => ({ id: entry[0], emails: entry[1].length })))

//console.log(threadsToEmails['HOUSE_OVERSIGHT_012037'])

fs.writeFileSync('threads.json', JSON.stringify(Object.entries(threadsToEmails).filter(entry => entry[1].length > 5)))