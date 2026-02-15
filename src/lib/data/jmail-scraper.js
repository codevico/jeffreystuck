import thread_ids from './thread_ids.json' with { type: 'json' }
import doj_ids from './doj_ids.json' with { type: 'json' }
import fs from 'fs'

console.log('found', thread_ids.length + doj_ids.length, 'threads to download')

const sleep = async(millis) => await new Promise(r => setTimeout(r, millis))

doj_ids.reverse()

for (const thread_id of [/*thread_ids,*/ ...doj_ids]) {
    if (thread_id.startsWith('HOUSE_OVERSIGHT')) {
        continue
    }
    console.log('downloading', thread_id)
    const response = await fetch(`https://jmail.world/api/threads/${thread_id}`)
    if (response.status === 200) {
        const data = await response.json()
        fs.writeFileSync(`./jmail/${thread_id}.json`, JSON.stringify(data))
        console.log(data)
    } else {
        console.log('not found')
    }
    await sleep(100)
}