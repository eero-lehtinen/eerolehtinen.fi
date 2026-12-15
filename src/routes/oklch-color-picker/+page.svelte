<script lang="ts">
	import screenshot from "#lib/images/oklch-color-picker.png?w=1067;512&enhanced"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
	import { resolve } from "$app/paths"
</script>

<ProjectPage project={projects.oklchColorPicker}>
	<p>
		The picker takes a color as a command-line argument and prints the edited
		color to stdout, which is how
		<a href={resolve("/oklch-color-picker-nvim")}>the Neovim plugin</a>
		uses it. It can also convert between formats without opening a window.
	</p>
	<Screenshot
		src={screenshot}
		alt="The picker window with lightness, chroma and hue controls"
	/>
	<p>
		OKLCH describes a color with lightness, chroma and hue. It is based on
		<a href="https://bottosson.github.io/posts/oklab/">Oklab</a>, a perceptual
		color space, so changing the hue doesn't change how light the color looks.
		Input and output can be <code>#rrggbb</code> hex colors, CSS
		<code>rgb()</code>, <code>hsl()</code> and <code>oklch()</code>,
		<code>0x</code> hex literals or plain lists of numbers.
	</p>
	<p>
		It also runs in the browser at
		<a href="https://oklch.eerolehtinen.fi/">oklch.eerolehtinen.fi</a>, compiled
		to WebAssembly from the same code. Prebuilt binaries are on the
		<a href="https://github.com/eero-lehtinen/oklch-color-picker/releases">
			releases page
		</a
		>, the crate is on
		<a href="https://crates.io/crates/oklch-color-picker">crates.io</a>, and the
		source is on
		<a href="https://github.com/eero-lehtinen/oklch-color-picker">GitHub</a>,
		where it has over 50 stars.
	</p>
</ProjectPage>
