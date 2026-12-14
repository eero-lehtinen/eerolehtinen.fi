<script lang="ts">
	import game from "#lib/images/thebouncingball-game.png?w=1080;336;168&enhanced"
	import skins from "#lib/images/thebouncingball-skins.png?w=1080;336;168&enhanced"
	import upgrades from "#lib/images/thebouncingball-upgrades.png?w=1080;336;168&enhanced"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
</script>

<ProjectPage project={projects.theBouncingBall}>
	<div class="grid max-w-lg grid-cols-3 gap-2">
		<Screenshot
			class=""
			src={game}
			sizes="168px"
			alt="The ball bouncing with a trail of particles, with the score and coins on screen"
		/>
		<Screenshot
			class=""
			src={upgrades}
			sizes="168px"
			alt="The upgrade menu with multipliers, spins and skins"
		/>
		<Screenshot
			class=""
			src={skins}
			sizes="168px"
			alt="The skin list with different balls to equip or buy"
		/>
	</div>
	<p>
		It is no longer available on Google Play, but there is an
		<a
			href="https://web.archive.org/web/20240106202613/https://play.google.com/store/apps/details?id=com.SGNG.TheBouncingBall&hl=en&gl=US"
		>
			archived copy of the store page</a
		>.
	</p>
</ProjectPage>
