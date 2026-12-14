<script lang="ts">
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"

	const sample = `fn fibonacci(x) {
    if x <= 1 {
        return x
    }
    return fibonacci(x - 1) + fibonacci(x - 2)
}

print("Fibonacci of 6 is", fibonacci(6))

squares := list()
for i in range(10) {
    push(squares, i * i)
}

for i, val in squares {
    size := val > 20 and "big" or "small"
    print("Index:", i, "Value:", val, "is", size)
}`
</script>

<ProjectPage project={projects.eerolang}>
	<p>
		I couldn't think of a language to try for
		<a href="https://adventofcode.com/2025">Advent of Code 2025</a>, so I made
		my own and wrote
		<a href="https://github.com/eero-lehtinen/advent-of-code-2025">
			my solutions
		</a>
		in it.
	</p>
	<p>
		The language is close to Python: types are checked at run time, and lists
		and maps can hold any type. The syntax combines declarations from Go, loops
		and logical expressions from Lua, and functions and braces from Rust.
		Statements need no newlines or semicolons between them.
	</p>
	<pre
		class="overflow-x-auto rounded-lg bg-gray-800 p-4 text-sm text-gray-100"
	>{sample}</pre>
	<p>
		Values are heap allocated and garbage collected, except small integers,
		which are stored in tagged pointers like in V8. It runs about as fast as
		Python. Scripts can be stepped through one instruction at a time, and the
		interpreter can be embedded in a Rust program as a library. There is also a
		tree-sitter grammar for highlighting in Neovim.
	</p>
	<p>
		The source is on
		<a href="https://github.com/eero-lehtinen/eerolang">GitHub</a>.
	</p>
</ProjectPage>
