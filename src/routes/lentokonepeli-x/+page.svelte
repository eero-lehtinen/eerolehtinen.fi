<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
</script>

<ProjectPage project={projects.lentokonepeliX}>
	<p>
		The engine has inheritance based game objects and its own collision
		detection and physics. The networking has noticeable latency, because
		client-side prediction is hard to get right with projectile weapons.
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
