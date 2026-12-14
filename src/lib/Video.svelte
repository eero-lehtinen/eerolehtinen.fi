<script lang="ts">
	import { onMount } from "svelte"

	interface Props {
		src: string
		autoplay?: boolean
	}

	let { src, autoplay = false }: Props = $props()

	// Rendered only on the client: browser extensions such as Video Speed
	// Controller insert their own elements next to a <video> before hydration,
	// which shifts the nodes Svelte expects and crashes the whole page.
	let mounted = $state(false)
	onMount(() => {
		mounted = true
	})
</script>

<div class="aspect-video">
	{#if mounted}
		<video
			class="size-full rounded-lg"
			{src}
			controls
			loop
			muted
			{autoplay}
			preload="metadata"
		></video>
	{/if}
</div>
