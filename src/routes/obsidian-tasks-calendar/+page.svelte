<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import monthView from "#lib/images/obsidian-tasks-calendar.png?w=1576;1024;512&enhanced"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
</script>

<ProjectPage project={projects.obsidianTasksCalendar}>
	<p>
		It works on desktop and mobile with the
		<a href="https://publish.obsidian.md/tasks/Introduction">Tasks plugin</a>,
		using its date syntax and task editor and supporting its recurring tasks. It
		also works with plain Markdown checkboxes.
	</p>
	<Screenshot
		src={monthView}
		alt="Month view with tasks on each day and an overdue task below the calendar"
	/>
	<p>
		Tasks can be dragged to another day to reschedule them, or reordered within
		a day. The calendar can be filtered with Tasks queries and a text search,
		and embedded in a note as a code block.
	</p>
	<p>
		I didn't write any of the code by hand. I described what I wanted, tried the
		result in Obsidian and gave feedback until it worked well. The code has unit
		tests, type checking and linting.
	</p>
	<p>
		Even without any promotion, the plugin has picked up dozens of users.
		According to GitHub Insights, many of them find it through AI chatbots.
	</p>
	<ProjectLinks>
		<GitHubLink repo="eero-lehtinen/obsidian-tasks-calendar" />
		{#snippet note()}
			Install with BRAT or from a
			<a
				href="https://github.com/eero-lehtinen/obsidian-tasks-calendar/releases"
			>
				GitHub release</a
			>.
		{/snippet}
	</ProjectLinks>
</ProjectPage>
