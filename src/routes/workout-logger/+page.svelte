<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import screens from "#lib/images/workout-logger.webp?w=992;512&enhanced"
	import ProjectLinks from "#lib/ProjectLinks.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
	import TryLink from "#lib/TryLink.svelte"
</script>

<ProjectPage project={projects.workoutLogger}>
	<p>
		It logs workouts, has a rest timer, and shows exercise history, records, a
		calendar and training frequency. It also tracks body measurements, which can
		be typed in, imported from a file or read from Health Connect on Android,
		and plots them on the same chart as lifts.
	</p>
	<p>
		Before writing any code, I worked with an agent to produce a spec and a
		phased implementation plan from my requirements, covering the features,
		architecture and sync protocol. We implemented the phases one by one, and I
		inspected and tested the app after each phase. The code was also checked
		with automated tests and AI code review workflows.
	</p>
	<p>
		While using the app at the gym, I noticed things to improve. I started
		agents from my phone to fix them, often several in parallel. They made the
		changes and deployed the updates on their own, sometimes before the workout
		was over.
	</p>
	<Screenshot
		src={screens}
		alt="Three phone screens: past sessions and the active session, the exercises of a session, and logging a set"
	/>
	<p>
		All data is in a SQLite database on the device, so the app works offline and
		without an account. The web app uses the SQLite WASM build. The Android app
		is the same web app inside a Capacitor shell, with native plugins for the
		rest timer and for updating the app without a new APK.
	</p>
	<p>
		Signing in adds sync between devices. The server is written with Hono and
		stores each user's rows as JSON without interpreting them, so app schema
		changes don't need server migrations. The server database is backed up to
		Cloudflare R2 with Litestream.
	</p>
	<ProjectLinks>
		<TryLink
			href="https://lift.eerolehtinen.fi/"
			label="Try lift.eerolehtinen.fi"
		/>
		<GitHubLink repo="eero-lehtinen/workout-logger" />
	</ProjectLinks>
</ProjectPage>
