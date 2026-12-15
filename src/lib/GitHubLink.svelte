<script lang="ts">
	import type { Snippet } from "svelte"

	interface Props {
		repo: string
		stars?: string
		children?: Snippet
	}

	let { repo, stars, children }: Props = $props()
</script>

<div class="flex flex-col items-start gap-2">
	<a
		href={`https://github.com/${repo}`}
		class="inline-flex items-center gap-2.5 rounded-lg border border-gray-400 px-3.5 py-2 font-medium text-gray-900 transition-transform duration-75 hover:bg-gray-300 active:bg-gray-400/40 motion-safe:active:scale-[0.97] motion-reduce:transition-none"
	>
		<enhanced:img
			class="size-5 shrink-0"
			src="#lib/images/github.png"
			alt="GitHub"
		/>
		<span>{repo}</span>
		{#if stars}
			<span
				class="inline-flex items-center gap-1 border-l border-gray-400 pl-2.5 text-sm leading-none text-gray-700 tabular-nums"
			>
				<svg
					class="size-4 shrink-0 fill-current"
					viewBox="0 0 16 16"
					aria-hidden="true"
				>
					<path
						d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z"
					/>
				</svg>
				{stars}<span class="sr-only"> stars</span>
			</span>
		{/if}
	</a>
	{#if children}
		<p class="text-sm text-gray-600">
			{@render children()}
		</p>
	{/if}
</div>
