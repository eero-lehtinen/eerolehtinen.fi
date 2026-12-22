<script lang="ts">
	import PageHead from "#lib/PageHead.svelte"
	import { portraitPreview } from "#lib/previewImages.ts"
	import { resolve } from "$app/paths"
	import LandingHeading from "./LandingHeading.svelte"
	import Projects from "./Projects.svelte"
</script>

<PageHead
	title="Eero Lehtinen"
	description="Eero Lehtinen is a software developer who builds apps, games, editor plugins and developer tools, including a color picker for Neovim and a programming language written in Rust."
	path={resolve("/")}
	image={portraitPreview}
/>

<main class="flex flex-col gap-10">
	<LandingHeading />
	<Projects />
</main>
