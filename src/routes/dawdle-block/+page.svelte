<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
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
		At its peak, the extension had around 200 active users on Chrome. The
		rewrite was finished but never released, because Chrome's Manifest V3
		removed the background pages it depended on, and the published jQuery
		version was eventually removed from Chrome for the same reason.
	</p>
	<div class="flex flex-col items-start gap-2">
		<div class="flex flex-wrap items-center gap-3">
			<TryLink
				href="https://addons.mozilla.org/en-US/firefox/addon/dawdle_block/"
				label="Get Firefox add-on"
			/>
			<GitHubLink repo="eero-lehtinen/dawdle-block" />
		</div>
		<p class="text-sm text-gray-600">
			No longer available on Chrome due to manifest incompatibility.
		</p>
	</div>
</ProjectPage>
