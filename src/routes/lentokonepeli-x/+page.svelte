<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
</script>

<ProjectPage project={projects.lentokonepeliX}>
	<p>
		The engine has inheritance based game objects and its own collision
		detection and physics. There is no client-side prediction, because it is
		hard to get right with projectile weapons, so input latency is noticeable.
	</p>
	<p>
		The game runs on Windows. Builds are on the
		<a href="https://github.com/eero-lehtinen/lentokonepeli-x/releases/latest">
			releases page
		</a>
		and the source is on
		<a href="https://github.com/eero-lehtinen/lentokonepeli-x">GitHub</a>.
	</p>
</ProjectPage>
