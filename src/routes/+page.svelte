<script lang="ts">
	import PageHead from "#lib/PageHead.svelte"
	import { portraitPreview } from "#lib/previewImages.ts"
	import { resolve } from "$app/paths"
	import LandingHeading from "./LandingHeading.svelte"
	import Projects from "./Projects.svelte"
</script>

<PageHead
	title="Eero Lehtinen"
	description="Software developer who enjoys systems programming and performance work. Heavy user of AI workflows like running agents in parallel and automating code review."
	path={resolve("/")}
	image={portraitPreview}
/>

<main class="flex flex-col gap-10">
	<LandingHeading />
	<Projects />
</main>
