<script lang="ts">
	import AiBadge from "#lib/AiBadge.svelte"
	import { type Project, projects } from "#lib/projects.ts"

	const projectList: Project[] = Object.values(projects)
</script>

<section class="mx-auto flex w-full max-w-[760px] flex-col items-stretch">
	<h2 class="mx-4 mb-2 border-b-2 border-gray-400 pb-2 text-3xl font-semibold">
		Projects
	</h2>
	<div class="flex flex-col">
		{#each projectList as project (project.name)}
			<a
				href={project.href}
				class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-lg p-4 transition-transform duration-75 hover:bg-gray-300 active:bg-gray-400/40 motion-safe:active:scale-[0.99] motion-reduce:transition-none sm:grid-cols-[3.5rem_auto_1fr]"
			>
				<span
					class="col-span-2 text-gray-600 tabular-nums sm:col-span-1 sm:pt-1 sm:text-lg"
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
								class="inline-flex items-center gap-1 text-xs leading-none font-medium text-gray-600 tabular-nums"
							>
								<svg
									class="size-3.5 shrink-0 fill-current"
									viewBox="0 0 16 16"
									aria-hidden="true"
								>
									<path
										d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"
									/>
								</svg>
								<span>{project.stars}</span
								><span class="sr-only"> GitHub stars</span>
							</span>
						{/if}
					</span>
					<span class="text-gray-800">{project.summary}</span>
				</span>
			</a>
		{/each}
	</div>
</section>
