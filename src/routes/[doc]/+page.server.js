import { getThreadByDocId, characters } from '$lib/emails.js'

export const load = async({ params }) => {
    const docId = params.doc
    const emails = getThreadByDocId(docId)
    const firstUser = emails[0]?.from
    const secondUser = emails.find(email => email.from.handle !== firstUser.handle)?.from || characters.EPSTEIN
    return { emails, firstUser, secondUser }
}