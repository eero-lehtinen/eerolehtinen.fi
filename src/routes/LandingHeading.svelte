<script lang="ts">
	// Negative margin cancels the padding so the text stays aligned with the heading.
	const linkClass =
		"hover-surface pressable -mx-3 flex items-center gap-2 rounded-lg px-3 py-1.5"
</script>

<section class="mt-12 flex flex-col gap-6 px-4 sm:flex-row sm:items-center">
	<div class="shrink-0">
		<enhanced:img
			class="size-40 rounded-3xl"
			src="#lib/images/portrait.jpg?w=480;320;160"
			sizes="160px"
			alt="Eero Lehtinen"
		/>
	</div>
	<div class="flex flex-col items-start">
		<h1 class="text-5xl font-bold sm:text-6xl">Eero Lehtinen</h1>
		<p class="mt-1 mb-2 text-xl font-medium text-gray-600">
			Software Developer
		</p>
		<p class="mb-2 text-pretty text-gray-800">
			I enjoy systems programming and performance work, and make heavy use of AI
			workflows like running coding agents in parallel and automating code
			review.
		</p>
		<a class={linkClass} href="mailto:eero@eerolehtinen.fi">
			<enhanced:img class="size-6" src="#lib/images/mail.png" alt="" />
			eero@eerolehtinen.fi
		</a>
		<div class="flex gap-7">
			<a class={linkClass} href="https://github.com/eero-lehtinen">
				<enhanced:img class="size-6" src="#lib/images/github.png" alt="" />
				<span>GitHub</span>
			</a>
			<a class={linkClass} href="https://www.linkedin.com/in/eero-lehtinen/">
				<enhanced:img class="size-6" src="#lib/images/linkedin.png" alt="" />
				<span>LinkedIn</span>
			</a>
		</div>
	</div>
</section>
