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
				class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 rounded-lg p-4 hover:bg-gray-300 sm:grid-cols-[3.5rem_1fr_auto]"
			>
				<span
					class="col-span-2 text-gray-600 tabular-nums sm:col-span-1 sm:pt-1 sm:text-lg"
				>
					{project.startYear}
				</span>
				<span class="flex flex-col gap-1">
					<span class="flex flex-wrap items-center gap-x-2.5 gap-y-1">
						<h3 class="text-2xl font-semibold">{project.name}</h3>
						{#if project.builtWithAi}
							<AiBadge />
						{/if}
						{#if project.stars}
							<span
								class="inline-flex items-center gap-1 text-sm leading-none text-gray-600 tabular-nums"
							>
								<svg
									class="size-3.5 shrink-0 fill-amber-400 stroke-amber-700"
									viewBox="0 0 20 20"
									stroke-width="2"
									stroke-linejoin="round"
									paint-order="stroke"
									aria-hidden="true"
								>
									<path
										d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
									/>
								</svg>
								<span>{project.stars}</span
								><span class="sr-only"> GitHub stars</span>
							</span>
						{/if}
					</span>
					<span class="text-gray-800">{project.summary}</span>
				</span>
				<enhanced:img
					class="size-14 rounded-lg"
					src={project.thumb}
					sizes="56px"
					alt=""
				/>
			</a>
		{/each}
	</div>
</section>
