<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import screenshot from "#lib/images/lentokonepeli-x.jpg?w=1920;1024;512&enhanced"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
</script>

<ProjectPage project={projects.lentokonepeliX}>
	<Screenshot
		src={screenshot}
		alt="Two planes in a dogfight, with a kill feed, a debug log and a minimap in the corners"
	/>
	<p>
		The engine has inheritance-based game objects, physics on a fixed 60 Hz
		timestep with interpolated rendering, and collision detection for convex
		polygons using the separating axis theorem. It also includes positional
		audio, a minimap and INI-based settings with rebindable keys. The menus,
		chat, scoreboard and kill feed are built with TGUI.
	</p>
	<p>
		Each client simulates its own plane, so the controls respond without network
		delay. The server detects hits and broadcasts the plane states to everyone,
		with jitter buffers to smooth out uneven packet timing.
	</p>
	<ProjectLinks>
		<GitHubLink repo="eero-lehtinen/lentokonepeli-x" />
		{#snippet note()}
			Windows builds are on the
			<a
				href="https://github.com/eero-lehtinen/lentokonepeli-x/releases/latest"
			>
				releases page</a
			>.
		{/snippet}
	</ProjectLinks>
</ProjectPage>
