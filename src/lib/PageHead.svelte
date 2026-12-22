<script lang="ts">
	import type { PreviewImage } from "./previewImages.ts"

	interface Props {
		title: string
		description: string
		path: string
		image: PreviewImage
	}

	let { title, description, path, image }: Props = $props()

	const siteOrigin = "https://eerolehtinen.fi"

	let url = $derived(new URL(path, siteOrigin).href)
	let imageUrl = $derived(new URL(image.src, siteOrigin).href)
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Eero Lehtinen" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content={String(image.w)} />
	<meta property="og:image:height" content={String(image.h)} />
	<meta property="og:image:alt" content={image.alt} />
	<meta
		name="twitter:card"
		content={image.w > image.h ? "summary_large_image" : "summary"}
	/>
</svelte:head>
