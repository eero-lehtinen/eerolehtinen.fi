<script lang="ts">
	import { asset } from "$app/paths"

	let started = $state(false)
</script>

<div class="flex w-full max-w-[448px] flex-col items-end gap-2 self-center">
	<!-- 448x576 playfield plus the CheerpJ licence banner below it. -->
	<div
		class="flex h-[600px] w-full items-center justify-center overflow-hidden rounded-lg bg-black"
	>
		{#if started}
			<iframe
				class="size-full"
				src={asset("swag-man-player.html")}
				title="Swag-Man"
			></iframe>
		{:else}
			<button
				type="button"
				class="cursor-pointer rounded-lg border-2 border-white px-6 py-3 text-xl font-semibold text-white pressable hover:bg-white hover:text-black active:border-stone-200 active:bg-stone-200 active:text-black"
				onclick={() => {
					started = true
				}}
			>
				Play in browser
			</button>
		{/if}
	</div>
	<!-- Removing the iframe is the only way to stop the Java runtime and its
	     sound; the game has no pause of its own. -->
	<button
		type="button"
		class="cursor-pointer rounded-lg border-2 border-stone-400 px-3 py-1 font-medium text-stone-800 hover-surface pressable disabled:invisible"
		disabled={!started}
		onclick={() => {
			started = false
		}}
	>
		Close game
	</button>
</div>
