<script>
    import { getRandomThreadId } from '$lib/emails'

    if (typeof window !== 'undefined') {
        const threadId = getRandomThreadId()
        window.location.href = `/thread/${threadId}`
    }
</script>