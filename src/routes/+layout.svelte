<script>
	import '../app.css'

	let { children } = $props()
</script>

<svelte:head>
	<title>Jeffreystuck</title>
</svelte:head>

{@render children()}
