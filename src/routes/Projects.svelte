<script lang="ts">
	import AiBadge from "#lib/AiBadge.svelte"
	import { type Project, projects } from "#lib/projects.ts"
	import StarIcon from "#lib/StarIcon.svelte"

	const projectList: Project[] = Object.values(projects)
</script>

<section class="flex flex-col items-stretch">
	<h2 class="mx-4 mb-2 border-b-2 border-stone-400 pb-2 text-3xl font-semibold">
		Projects
	</h2>
	<div class="flex flex-col">
		{#each projectList as project (project.name)}
			<a
				href={project.href}
				class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg p-4 [--press-scale:0.99] hover-surface pressable sm:grid-cols-[3.5rem_auto_1fr]"
			>
				<span
					class="col-span-2 text-stone-600 tabular-nums sm:col-span-1 sm:pt-1 sm:text-lg"
				>
					{project.startYear}
				</span>
				<enhanced:img
					class="size-14 rounded-lg"
					src={project.thumb}
					sizes="56px"
					alt=""
				/>
				<span class="flex flex-col gap-1">
					<span class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
						<h3 class="text-2xl font-semibold">{project.name}</h3>
						{#if project.builtWithAi}
							<AiBadge />
						{/if}
						{#if project.stars}
							<span
								class="inline-flex items-center gap-1 text-xs leading-none font-medium text-stone-600 tabular-nums"
							>
								<StarIcon class="size-3.5" />
								<span>{project.stars}</span
								><span class="sr-only"> GitHub stars</span>
							</span>
						{/if}
					</span>
					<span class="text-stone-800">{project.summary}</span>
				</span>
			</a>
		{/each}
	</div>
</section>
