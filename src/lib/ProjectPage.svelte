<script lang="ts">
	import PhotoSwipeLightbox from "photoswipe/lightbox"
	import type { Snippet } from "svelte"
	import { onMount } from "svelte"
	import { resolve } from "$app/paths"
	import AiBadge from "./AiBadge.svelte"
	import PageHead from "./PageHead.svelte"
	import { portraitPreview } from "./previewImages.ts"
	import type { Project } from "./projects.ts"
	import "photoswipe/style.css"

	let { project, children }: { project: Project; children: Snippet } = $props()

	let content = $state<HTMLElement>()

	onMount(() => {
		const lightbox = new PhotoSwipeLightbox({
			gallery: content,
			children: "a[data-pswp-width]",
			padding: { top: 16, bottom: 16, left: 16, right: 16 },
			pswpModule: () => import("photoswipe"),
		})
		lightbox.init()
		return () => lightbox.destroy()
	})
</script>

<PageHead
	title="{project.name} - Eero Lehtinen"
	description={project.summary}
	path={project.href}
	image={project.preview ?? portraitPreview}
/>

<main class="flex flex-col gap-6 p-4">
	<a
		href={resolve("/")}
		class="group flex items-center gap-2 self-start text-lg font-medium text-stone-600 pressable hover:text-stone-900 active:text-stone-950"
	>
		<svg
			class="size-5 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
			viewBox="0 0 20 20"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M16 10H4m5-5-5 5 5 5" />
		</svg>
		All projects
	</a>
	<header class="flex items-center gap-4">
		<enhanced:img
			class="size-16 rounded-lg"
			src={project.thumb}
			sizes="64px"
			alt=""
		/>
		<div>
			<h1 class="text-4xl font-semibold">{project.name}</h1>
			<div class="mt-0.5 flex items-center gap-2.5">
				<p class="text-stone-600 tabular-nums">{project.startYear}</p>
				{#if project.builtWithAi}
					<AiBadge />
				{/if}
			</div>
		</div>
	</header>
	<p class="text-lg">{project.summary}</p>
	<div
		bind:this={content}
		class="flex flex-col gap-4 text-stone-800 [&_code]:rounded [&_code]:bg-stone-200 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.9em] [&_p_a]:text-blue-700 [&_p_a:hover]:underline"
	>
		{@render children()}
	</div>
</main>
