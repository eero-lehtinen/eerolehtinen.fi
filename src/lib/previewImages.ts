import lentokonepelix from "#lib/images/lentokonepeli-x.jpg?w=1200&format=jpg&as=img"
import matopeli from "#lib/images/matopeli.jpg?w=1200&format=jpg&as=img"
import obsidianTasksCalendar from "#lib/images/obsidian-tasks-calendar.png?w=1200&format=jpg&as=img"
import oklchColorPicker from "#lib/images/oklch-color-picker.png?format=jpg&as=img"
import oklchColorPickerNvim from "#lib/images/oklch-color-picker-nvim.png?w=1200&flatten&background=white&format=jpg&as=img"
import portrait from "#lib/images/portrait.jpg?format=jpg&as=img"
import theBouncingBall from "#lib/images/thebouncingball-game.png?w=1080&h=567&fit=cover&position=top&format=jpg&as=img"
import workoutLogger from "#lib/images/workout-logger.webp?format=jpg&as=img"

export interface PreviewImage {
	src: string
	w: number
	h: number
	alt: string
}

// Link previews use JPEG because not every site that shows them supports WebP
// or AVIF.
export const portraitPreview: PreviewImage = {
	...portrait,
	alt: "Portrait of Eero Lehtinen",
}

export const projectPreviews = {
	workoutLogger: {
		...workoutLogger,
		alt: "Three phone screens of Workout Logger",
	},
	obsidianTasksCalendar: {
		...obsidianTasksCalendar,
		alt: "Month view of Obsidian Tasks Calendar",
	},
	oklchColorPickerNvim: {
		...oklchColorPickerNvim,
		alt: "Neovim with highlighted colors and the color picker open on top of it",
	},
	oklchColorPicker: {
		...oklchColorPicker,
		alt: "OKLCH Color Picker window",
	},
	matopeli: {
		...matopeli,
		alt: "A centipede shooting at a horde of enemies in Matopeli",
	},
	lentokonepeliX: {
		...lentokonepelix,
		alt: "Two planes in a dogfight in Lentokonepeli-X",
	},
	theBouncingBall: {
		...theBouncingBall,
		alt: "The ball bouncing with a trail of particles in TheBouncingBall",
	},
} satisfies Record<string, PreviewImage>
