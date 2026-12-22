<script lang="ts">
	import StarIcon from "./StarIcon.svelte"

	interface Props {
		repo: string
		stars?: string
	}

	let { repo, stars }: Props = $props()
</script>

<a
	href={`https://github.com/${repo}`}
	class="inline-flex items-center gap-2.5 self-start rounded-lg border border-stone-400 px-3.5 py-2 font-medium text-stone-900 hover-surface pressable"
>
	<enhanced:img
		class="size-5 shrink-0"
		src="#lib/images/github.png"
		alt="GitHub"
	/>
	<span>{repo}</span>
	{#if stars}
		<span
			class="inline-flex items-center gap-1 border-l border-stone-400 pl-2.5 text-sm leading-none text-stone-700 tabular-nums"
		>
			<StarIcon />
			{stars}<span class="sr-only"> stars</span>
		</span>
	{/if}
</a>
