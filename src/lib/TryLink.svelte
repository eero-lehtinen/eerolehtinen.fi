<script lang="ts">
	interface Props {
		href: string
		label: string
	}

	let { href, label }: Props = $props()
</script>

<a
	{href}
	class="inline-flex items-center gap-2 self-start rounded-lg border border-gray-900 bg-gray-900 px-3.5 py-2 font-medium text-white transition-transform duration-75 hover:border-gray-700 hover:bg-gray-700 active:border-gray-800 active:bg-gray-800 motion-safe:active:scale-[0.97] motion-reduce:transition-none"
>
	<span>{label}</span>
	<svg
		class="size-4 shrink-0"
		viewBox="0 0 20 20"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path d="M6 14 14 6m0 0H7m7 0v7" />
	</svg>
</a>
