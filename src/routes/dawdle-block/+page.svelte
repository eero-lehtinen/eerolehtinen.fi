<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
</script>

<ProjectPage project={projects.dawdleBlock}>
	<p>
		I wanted to control my own web usage, and no other extension could block and
		allow individual YouTube channels. Dawdle Block also supports multiple
		independent block lists and timers, such as different rules for each day of
		the week.
	</p>
	<p>
		The rewrite was finished but never released, because Chrome's Manifest V3
		removed the background pages it depended on. That same change also led to
		the published jQuery version being removed from Chrome.
	</p>
	<p>
		The
		<a href="https://addons.mozilla.org/en-US/firefox/addon/dawdle_block/">
			Firefox add-on
		</a>
		is still available, and the source is on
		<a href="https://github.com/eero-lehtinen/dawdle-block">GitHub</a>.
	</p>
</ProjectPage>
