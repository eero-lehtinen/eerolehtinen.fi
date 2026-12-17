<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import TryLink from "#lib/TryLink.svelte"
</script>

<ProjectPage project={projects.dawdleBlock}>
	<p>
		I wanted to control my own web usage, and no other extension could block and
		allow individual YouTube channels. Dawdle Block also supports multiple
		independent block lists and timers, such as different rules for each day of
		the week.
	</p>
	<p>
		At its peak, the extension had around 200 active users on Chrome. I finished
		the rewrite, but never released it because Chrome's Manifest V3 didn't have
		the APIs it needed at the time. Chrome later removed Manifest V2 extensions,
		taking the published jQuery version off the Chrome Web Store.
	</p>
	<ProjectLinks>
		<TryLink
			href="https://addons.mozilla.org/en-US/firefox/addon/dawdle_block/"
			label="Get Firefox add-on"
		/>
		<GitHubLink repo="eero-lehtinen/dawdle-block" />
		{#snippet note()}
			No longer available on Chrome due to manifest incompatibility.
		{/snippet}
	</ProjectLinks>
</ProjectPage>
