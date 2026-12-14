<script lang="ts">
	import matopeliVideo from "#lib/images/matopeli.mp4"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Video from "#lib/Video.svelte"
</script>

<ProjectPage project={projects.matopeli}>
	<p>
		You have lots of hands so why not use them? Will be coming to PC, Android
		and iOS. At some point.
	</p>
	<Video src={matopeliVideo} autoplay />
</ProjectPage>
