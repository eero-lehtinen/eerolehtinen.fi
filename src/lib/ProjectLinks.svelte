<script lang="ts">
	import type { Snippet } from "svelte"

	interface Props {
		children: Snippet
		note?: Snippet
	}

	let { children, note }: Props = $props()
</script>

<div class="flex flex-col items-start gap-2">
	<div class="flex flex-wrap items-center gap-3">
		{@render children()}
	</div>
	{#if note}
		<p class="text-sm text-stone-600">
			{@render note()}
		</p>
	{/if}
</div>
