<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Player from "./Player.svelte"
</script>

<ProjectPage project={projects.swagMan}>
	<Player />
	<p>
		The original Java program runs in the browser through CheerpJ, so the first
		start takes a while. Click the game to give it keyboard focus, then use the
		arrow keys or WASD to move, Enter to select and plus and minus to change the
		volume.
	</p>
	<p>
		Made in about two weeks, with the mechanics recreated based on The Pac-Man
		Dossier. Two things differ from the original: the game runs at 100 fps
		instead of 60, which makes bugs like passing through ghosts less likely, and
		it doesn't end on level 256.
	</p>
	<p>
		I wrote this at 16, so the code is full of circular dependencies and
		unnecessary if-statement chains, but the game itself works well.
	</p>
	<p>
		The jar is on the
		<a href="https://github.com/eero-lehtinen/swag-man/releases/tag/v1.0">
			releases page
		</a>
		and the source is on
		<a href="https://github.com/eero-lehtinen/swag-man">GitHub</a>.
	</p>
</ProjectPage>
