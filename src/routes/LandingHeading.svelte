<script lang="ts">
	// Negative margin cancels the padding so the text stays aligned with the heading.
	const linkClass =
		"hover-surface pressable -mx-3 flex items-center gap-2 rounded-lg px-3 py-1.5"
</script>

<section class="mt-12 flex flex-col px-4">
	<div class="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
		<div class="shrink-0">
			<enhanced:img
				class="size-32 rounded-3xl sm:size-36"
				src="#lib/images/portrait.jpg?w=432;288;144"
				sizes="(min-width: 640px) 144px, 128px"
				alt="Eero Lehtinen"
			/>
		</div>
		<div>
			<!-- 12vw keeps the name on one line down to 320px wide screens. -->
			<h1 class="text-[min(3rem,12vw)] leading-none font-bold sm:text-6xl">
				Eero Lehtinen
			</h1>
			<p class="mt-1 text-xl font-medium text-stone-600 sm:text-2xl">
				Software Developer
			</p>
		</div>
	</div>
	<p class="mt-3 mb-2 text-pretty text-stone-800 sm:mt-5 sm:text-lg">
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
