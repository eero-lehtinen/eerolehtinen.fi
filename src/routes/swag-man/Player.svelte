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
				class="cursor-pointer rounded-lg border-2 border-white px-6 py-3 text-xl font-semibold text-white transition-transform duration-75 hover:bg-white hover:text-black active:border-gray-200 active:bg-gray-200 active:text-black motion-safe:active:scale-[0.97] motion-reduce:transition-none"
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
		class="cursor-pointer rounded-lg border-2 border-gray-400 px-3 py-1 font-medium text-gray-800 transition-transform duration-75 hover:bg-gray-300 active:bg-gray-400/40 disabled:invisible motion-safe:active:scale-[0.97] motion-reduce:transition-none"
		disabled={!started}
		onclick={() => {
			started = false
		}}
	>
		Close game
	</button>
</div>
