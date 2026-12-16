<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import screenshot from "#lib/images/oklch-color-picker-nvim.png?w=2088;1024;512&enhanced"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
	import { resolve } from "$app/paths"
</script>

<ProjectPage project={projects.oklchColorPickerNvim}>
	<p>
		A terminal doesn't have the resolution for a good color picker, so the
		plugin opens
		<a href={resolve("/oklch-color-picker")}>OKLCH Color Picker</a> in a
		separate window and writes the edited color back to the buffer in its
		original format.
	</p>
	<Screenshot
		src={screenshot}
		alt="Neovim with highlighted colors in different formats, and the picker application open on top of it"
	/>
	<p>
		It recognizes <code>#rrggbb</code> hex colors, CSS functions,
		<code>0x</code> hex literals, Tailwind classes, plain lists of numbers and
		user-defined formats, and it can also show colors reported by language
		servers. Highlighting is asynchronous and only processes the visible lines.
	</p>
	<p>
		The picker and a color-parsing library are downloaded automatically from the
		picker's GitHub releases, with prebuilt binaries for Linux, macOS and
		Windows.
	</p>
	<ProjectLinks>
		<GitHubLink
			repo="eero-lehtinen/oklch-color-picker.nvim"
			stars={projects.oklchColorPickerNvim.stars}
		/>
		{#snippet note()}
			Based on release downloads, the plugin has hundreds of users and over
			20,000 binary downloads in total.
		{/snippet}
	</ProjectLinks>
</ProjectPage>
