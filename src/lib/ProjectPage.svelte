<script lang="ts">
	import type { Snippet } from "svelte"
	import { resolve } from "$app/paths"
	import type { Project } from "./projects.ts"

	let { project, children }: { project: Project; children: Snippet } = $props()
</script>

<svelte:head>
	<title>{project.name} - Eero Lehtinen</title>
	<meta name="description" content={project.summary} />
</svelte:head>

<main class="mx-auto flex max-w-[760px] flex-col gap-6 p-4">
	<a
		href={resolve("/")}
		class="group flex items-center gap-2 self-start text-lg font-medium text-gray-600 hover:text-gray-900"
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
		<img
			class="size-16 rounded-lg"
			src={project.thumb}
			alt=""
			width="64"
			height="64"
		/>
		<div>
			<h1 class="text-4xl font-semibold">{project.name}</h1>
			<p class="text-gray-600 tabular-nums">{project.startYear}</p>
		</div>
	</header>
	<p class="text-lg">{project.summary}</p>
	<div
		class="flex flex-col gap-4 text-gray-800 [&_a]:text-blue-700 [&_a:hover]:underline"
	>
		{@render children()}
	</div>
</main>
