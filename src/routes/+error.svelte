<script lang="ts">
	import { resolve } from "$app/paths"
	import { page } from "$app/state"

	let message = $derived(
		page.status === 404 ? "Page not found" : "Something went wrong",
	)
</script>

<svelte:head>
	<title>{message} - Eero Lehtinen</title>
</svelte:head>

<main class="mt-12 flex flex-col items-start gap-4 px-4">
	<div>
		<p class="text-xl font-medium text-stone-600 tabular-nums">{page.status}</p>
		<h1 class="text-4xl font-semibold">{message}</h1>
	</div>
	<a href={resolve("/")} class="text-lg text-blue-700 hover:underline">
		Go to the home page
	</a>
</main>
