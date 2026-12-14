<script lang="ts">
	import { projects } from "#lib/projects.ts"
</script>

<section class="mx-auto flex w-full max-w-[760px] flex-col items-stretch">
	<h2 class="mx-4 mb-2 border-b-2 border-gray-400 pb-2 text-3xl font-semibold">
		Projects
	</h2>
	<div class="flex flex-col">
		{#each Object.values(projects) as project (project.name)}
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
					<h3 class="text-2xl font-semibold">{project.name}</h3>
					<span class="text-gray-800">{project.summary}</span>
				</span>
				<img
					class="size-14 rounded-lg"
					src={project.thumb}
					alt=""
					width="56"
					height="56"
				/>
			</a>
		{/each}
	</div>
</section>
