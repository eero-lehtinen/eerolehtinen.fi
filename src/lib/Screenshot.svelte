<script lang="ts">
	import type { Picture } from "@sveltejs/enhanced-img"

	interface Props {
		src: Picture
		alt: string
		sizes?: string
		class?: string
	}

	let {
		src,
		alt,
		sizes = "(min-width: 544px) 512px, 100vw",
		class: className = "max-w-lg",
	}: Props = $props()
</script>

<!-- ProjectPage opens these links in a PhotoSwipe lightbox. -->
<a
	href={src.img.src}
	target="_blank"
	data-pswp-width={src.img.w}
	data-pswp-height={src.img.h}
	data-pswp-srcset={src.sources.webp}
	class={[
		"block cursor-zoom-in overflow-hidden rounded-lg border border-stone-400",
		className,
	]}
>
	<enhanced:img class="w-full" {src} {sizes} {alt} />
	<span class="sr-only">Show larger image</span>
</a>
