<script lang="ts">
	// Negative margin cancels the padding so the text stays aligned with the heading.
	const linkClass =
		"-mx-3 flex items-center gap-2 rounded-lg px-3 py-1.5 transition-transform duration-75 hover:bg-gray-300 active:bg-gray-400/40 motion-safe:active:scale-[0.97] motion-reduce:transition-none"
</script>

<section
	class="mx-auto mt-12 flex w-full max-w-[760px] flex-col gap-6 px-4 sm:flex-row sm:items-center"
>
	<enhanced:img
		class="size-40 rounded-3xl"
		src="#lib/images/portrait.jpg?w=480;320;160"
		sizes="160px"
		alt="Eero Lehtinen"
	/>
	<div class="flex flex-col items-start">
		<h1 class="text-5xl font-bold sm:text-6xl">Eero Lehtinen</h1>
		<p class="mt-1 mb-2 text-xl font-medium text-gray-600">
			Software Developer
		</p>
		<a class={linkClass} href="mailto:eero@eerolehtinen.fi">
			<enhanced:img class="size-6" src="#lib/images/mail.png" alt="Email" />
			eero@eerolehtinen.fi
		</a>
		<div class="flex gap-7">
			<a class={linkClass} href="https://github.com/eero-lehtinen">
				<enhanced:img
					class="size-6"
					src="#lib/images/github.png"
					alt="GitHub"
				/>
				<span>GitHub</span>
			</a>
			<a class={linkClass} href="https://www.linkedin.com/in/eero-lehtinen/">
				<enhanced:img
					class="size-6"
					src="#lib/images/linkedin.png"
					alt="LinkedIn"
				/>
				<span>LinkedIn</span>
			</a>
		</div>
	</div>
</section>
