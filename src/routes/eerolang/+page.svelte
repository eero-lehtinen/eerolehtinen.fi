<script lang="ts">
	import GitHubLink from "#lib/GitHubLink.svelte"
	import ProjectPage from "#lib/ProjectPage.svelte"
	import { projects } from "#lib/projects.ts"

	const span = (color: string) => (text: string) =>
		`<span class="${color}">${text}</span>`
	const kw = span("text-purple-300")
	const fn = span("text-sky-300")
	const str = span("text-green-300")
	const num = span("text-orange-300")

	// Highlighted by hand: the language only has a tree-sitter grammar, and
	// highlighters for the web such as Shiki need a TextMate one.
	const sample = [
		`${kw("fn")} ${fn("fibonacci")}(x) {`,
		`    ${kw("if")} x &lt;= ${num("1")} {`,
		`        ${kw("return")} x`,
		`    }`,
		`    ${kw("return")} ${fn("fibonacci")}(x - ${num("1")}) + ${fn("fibonacci")}(x - ${num("2")})`,
		`}`,
		``,
		`${fn("print")}(${str('"Fibonacci of 6 is"')}, ${fn("fibonacci")}(${num("6")}))`,
		``,
		`squares := ${fn("list")}()`,
		`${kw("for")} i ${kw("in")} ${fn("range")}(${num("10")}) {`,
		`    ${fn("push")}(squares, i * i)`,
		`}`,
		``,
		`${kw("for")} i, val ${kw("in")} squares {`,
		`    size := val &gt; ${num("20")} ${kw("and")} ${str('"big"')} ${kw("or")} ${str('"small"')}`,
		`    ${fn("print")}(${str('"Index:"')}, i, ${str('"Value:"')}, val, ${str('"is"')}, size)`,
		`}`,
	].join("\n")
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
		The language is close to Python: types are checked at runtime, and lists and
		maps can hold any type. The syntax combines declarations from Go, loops and
		logical expressions from Lua, and functions and braces from Rust. Statements
		need no newlines or semicolons between them.
	</p>
	<pre
		class="overflow-x-auto rounded-lg bg-stone-800 p-4 text-sm text-stone-100"
	>{@html sample}</pre>
	<p>
		Values are heap allocated and garbage collected, except small integers,
		which are stored in tagged pointers like in V8. It runs about as fast as
		Python. Scripts can be stepped through one instruction at a time, and the
		interpreter can be embedded in a Rust program as a library. There is also a
		tree-sitter grammar for syntax highlighting in Neovim.
	</p>
	<GitHubLink repo="eero-lehtinen/eerolang" />
</ProjectPage>
