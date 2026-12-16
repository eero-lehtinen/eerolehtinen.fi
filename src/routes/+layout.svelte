<script lang="ts">
	import "../app.css"

	let { children } = $props()
</script>

<div class="mx-auto box-content max-w-[760px] p-4">
	{@render children()}
</div>
