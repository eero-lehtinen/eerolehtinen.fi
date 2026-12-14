<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
</script>

<ProjectPage project={projects.swagMan}>
	<p>
		All the original game mechanics are recreated based on The Pac-Man Dossier.
		Two things differ: the game runs at 100 fps instead of 60, which makes bugs
		like passing through ghosts less likely, and it doesn't end on level 256.
	</p>
	<p>
		I wrote this at 16, so the code is full of circular dependencies and
		if-statements, but the game itself works well.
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
