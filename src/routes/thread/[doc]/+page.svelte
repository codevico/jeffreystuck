<script>
    import { getRandomThreadId } from '$lib/emails'

    const { data } = $props()

    function goToRandomPage() {
        const threadId = getRandomThreadId()
        window.location.href = `/thread/${threadId}`
    }
</script>

<div class="pesterlog-outer">
    <h1 class="title">Jeffrey: Open message.</h1>
    <div class="pesterlog">
        {#if data.firstUser && data.secondUser }
        <span style="margin-bottom:1rem;">-- {data.firstUser.handle} <span style="color:{data.firstUser.color}">[{data.firstUser.initials}]</span> began pestering {data.secondUser.handle} <span style="color:{data.secondUser.color}">[{data.secondUser.initials}]</span> at {data.emails[0].date ? `${String(data.emails[0].date.getHours()).padStart(2, '0')}:${String(data.emails[0].date.getMinutes()).padStart(2, '0')}` : '??:??'} --</span>
        {/if}
        {#each data.emails as email}
        {#each email.text.split('\n').filter(line => !!line?.trim()) as line}
        <span style="color:{email.from.color}">{email.from.initials}: {line}</span>
        {/each}
        {/each}
    </div>
    <span class="footer">
        <a href={'javascript:void(0)'} onclick={() => goToRandomPage()}>Random page</a>
        <a href="https://tolom.me/" target="_blank">&copy; Tolom Industries</a>
        <a href="https://github.com/codevico/jeffreystuck/" target="_blank">Github</a>
    </span>
</div>

<style>
    .pesterlog-outer {
        margin: 0 auto;
        background: #eeeeee;
        padding: 24px;
        height: 100%;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        gap: 24px;
    }
    .title {
        font-size: 30px;
        text-align: center;
    }
    .pesterlog {
        padding: 12px 32px;
        border: 1px dashed grey;
        width: 100%;
        max-width: 630px;
        overflow-wrap: anywhere;
        display: flex;
        flex-direction: column;
    }
    .footer {
        margin-top: auto;
        display: flex;
        gap: 2ch;
        flex-wrap: wrap;
    }
    .footer > *:nth-child(2) {
        margin-left: auto;
    }
</style>