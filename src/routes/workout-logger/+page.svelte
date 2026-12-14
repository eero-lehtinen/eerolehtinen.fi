<script lang="ts">
	import screens from "#lib/images/workout-logger.webp?w=992;512&enhanced"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"
	import Screenshot from "#lib/Screenshot.svelte"
</script>

<ProjectPage project={projects.workoutLogger}>
	<p>
		It logs workouts, has a rest timer, and shows exercise history, records, a
		calendar and how often I train. It also tracks body measurements, which can
		be typed in, imported from a file or read from Health Connect on Android.
		They are shown in the same chart as lifts.
	</p>
	<p>
		I used AI coding agents with spec-driven development. Before any code, the
		agents wrote specs from my requirements: the features, architecture, sync
		protocol and implementation plan. I reviewed them, and the agents then
		implemented the plan in phases. I tested each phase by using the app, and
		the code was also checked with automated tests and AI code review workflows.
	</p>
	<p>
		While using the app at the gym, I noticed things to improve. I started
		agents from my phone to make them, several in parallel. They made the
		changes and deployed the updates on their own, sometimes before the workout
		was over.
	</p>
	<Screenshot
		src={screens}
		alt="Three phone screens: past sessions and the running session, the exercises of a session, and logging a set"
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
	<p>
		The app is at
		<a href="https://lift.eerolehtinen.fi/">lift.eerolehtinen.fi</a>
		and the source is on
		<a href="https://github.com/eero-lehtinen/workout-logger">GitHub</a>.
	</p>
</ProjectPage>
