<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Player from "./Player.svelte"
</script>

<ProjectPage project={projects.swagMan}>
	<Player />
	<p>
		The original Java program runs in the browser through CheerpJ, so it takes a
		while to load the first time. Click the game to give it keyboard focus, then
		use the arrow keys or WASD to move, Enter to select, and + and - to adjust
		the volume.
	</p>
	<p>
		Made in about two weeks, with the mechanics recreated based on The Pac-Man
		Dossier. Two things differ from the original: the game runs at 100 fps
		instead of 60, which makes bugs like passing through ghosts less likely, and
		it doesn't end on level 256.
	</p>
	<p>
		I wrote this at 16, so the code is full of circular dependencies and
		unnecessary if-statement chains.
	</p>
	<ProjectLinks>
		<GitHubLink repo="eero-lehtinen/swag-man" />
		{#snippet note()}
			The JAR file is on the
			<a href="https://github.com/eero-lehtinen/swag-man/releases/tag/v1.0">
				releases page</a
			>.
		{/snippet}
	</ProjectLinks>
</ProjectPage>
