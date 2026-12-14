<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
</script>

<ProjectPage project={projects.theBouncingBall}>
	<p>
		It is no longer available on Google Play, but there is an
		<a
			href="https://web.archive.org/web/20240106202613/https://play.google.com/store/apps/details?id=com.SGNG.TheBouncingBall&hl=en&gl=US"
		>
			archived copy of the store page</a
		>.
	</p>
</ProjectPage>
