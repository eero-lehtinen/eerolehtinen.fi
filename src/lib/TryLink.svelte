<script lang="ts">
	interface Props {
		href: string
		label: string
	}

	let { href, label }: Props = $props()
</script>

<a
	{href}
	class="inline-flex items-center gap-2 self-start rounded-lg border border-stone-900 bg-stone-900 px-3.5 py-2 font-medium text-white pressable hover:border-stone-700 hover:bg-stone-700 active:border-stone-800 active:bg-stone-800"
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
