import fs from 'fs'

const emails = {}

for (const fileName of fs.readdirSync('./jmail')) {
    emails[fileName.replace('.json', '')] = JSON.parse(fs.readFileSync(`./jmail/${fileName}`))
}

fs.writeFileSync('emails.json', JSON.stringify(emails))