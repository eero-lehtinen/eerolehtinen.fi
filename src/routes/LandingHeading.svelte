<script lang="ts">
	// Negative margin cancels the padding so the text stays aligned with the heading.
	const linkClass =
		"hover-surface pressable -mx-3 flex items-center gap-2 rounded-lg px-3 py-1.5"
</script>

<section class="mt-12 flex flex-col px-4">
	<div class="flex items-center gap-4 sm:gap-6">
		<div class="shrink-0">
			<enhanced:img
				class="size-20 rounded-2xl sm:size-28 sm:rounded-3xl"
				src="#lib/images/portrait.jpg?w=336;224;112"
				sizes="(min-width: 640px) 112px, 80px"
				alt="Eero Lehtinen"
			/>
		</div>
		<div>
			<h1 class="text-3xl font-bold sm:text-6xl">Eero Lehtinen</h1>
			<p class="text-lg font-medium text-gray-600 sm:mt-1 sm:text-xl">
				Software Developer
			</p>
		</div>
	</div>
	<p class="mt-5 mb-2 text-pretty text-gray-800 sm:text-lg">
		I enjoy systems programming and performance work, and make heavy use of AI
		workflows like running coding agents in parallel and automating code review.
	</p>
	<div class="flex flex-col items-start sm:flex-row sm:gap-7">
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
