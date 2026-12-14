// The plugin only types imports ending in `?enhanced`, so imports that also
// pass imagetools directives (`?w=64&enhanced`) need their own declaration.
declare module "*&enhanced" {
	import type { Picture } from "@sveltejs/enhanced-img"

	const value: Picture
	export default value
}
