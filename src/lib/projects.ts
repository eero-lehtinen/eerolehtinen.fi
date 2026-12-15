import type { Picture } from "@sveltejs/enhanced-img"
import dawdleBlockThumb from "#lib/images/dawdle-block-thumb.png?w=64&enhanced"
import eerolangThumb from "#lib/images/eerolang-thumb.png?w=192;128;64&enhanced"
import lentokonepelixThumb from "#lib/images/lentokonepeli-x-thumb.png?w=64&enhanced"
import matopeliThumb from "#lib/images/matopeli-thumb.png?w=192;128;64&enhanced"
import obsidianTasksCalendarThumb from "#lib/images/obsidian-tasks-calendar-thumb.png?w=192;128;64&enhanced"
import oklchColorPickerNvimThumb from "#lib/images/oklch-color-picker-nvim-thumb.png?w=192;128;64&enhanced"
import oklchColorPickerThumb from "#lib/images/oklch-color-picker-thumb.png?w=192;128;64&enhanced"
import swagmanThumb from "#lib/images/swag-man-thumb.png?w=64&enhanced"
import theBouncingBallThumb from "#lib/images/thebouncingball-thumb.png?w=64&enhanced"
import workoutLoggerThumb from "#lib/images/workout-logger-thumb.png?w=192;128;64&enhanced"
import { resolve } from "$app/paths"

export interface Project {
	name: string
	startYear: number
	thumb: Picture
	summary: string
	href: string
}

export const projects = {
	workoutLogger: {
		name: "Workout Logger",
		startYear: 2026,
		thumb: workoutLoggerThumb,
		summary:
			"A local-first strength training logger for web and Android. I built it in a few nights with AI coding agents and spec-driven development, and it has everything I need for daily use: exercise history, charts, sync between devices and backups. Written in TypeScript with React. Data is stored in SQLite on the device.",
		href: resolve("/workout-logger"),
	},
	obsidianTasksCalendar: {
		name: "Obsidian Tasks Calendar",
		startYear: 2026,
		thumb: obsidianTasksCalendarThumb,
		summary:
			"An Obsidian plugin that shows Markdown tasks in month, week and day calendar views, where they can be completed, edited and rescheduled by dragging. Built with AI coding agents in TypeScript with React.",
		href: resolve("/obsidian-tasks-calendar"),
	},
	eerolang: {
		name: "Eerolang",
		startYear: 2025,
		thumb: eerolangThumb,
		summary:
			"A dynamically typed programming language written in Rust, with a tokenizer, a recursive descent parser, a one-pass bytecode compiler and a stack based virtual machine.",
		href: resolve("/eerolang"),
	},
	oklchColorPickerNvim: {
		name: "oklch-color-picker.nvim",
		startYear: 2024,
		thumb: oklchColorPickerNvimThumb,
		summary:
			"A Neovim plugin that highlights the colors in a buffer and opens the one under the cursor in a graphical picker. Written in Lua, with color parsing in Rust.",
		href: resolve("/oklch-color-picker-nvim"),
	},
	oklchColorPicker: {
		name: "OKLCH Color Picker",
		startYear: 2024,
		thumb: oklchColorPickerThumb,
		summary:
			"The picker application for the Neovim plugin, which also works standalone and in the browser. Written in Rust with egui, and edits colors in the perceptual OKLCH color space.",
		href: resolve("/oklch-color-picker"),
	},
	matopeli: {
		name: "Matopeli",
		startYear: 2024,
		thumb: matopeliThumb,
		summary:
			"A multiplayer shooter where you play as a centipede fighting off hordes of enemies. Written in Rust with the Bevy game engine for PC and mobile.",
		href: resolve("/matopeli"),
	},
	dawdleBlock: {
		name: "Dawdle Block",
		startYear: 2019,
		thumb: dawdleBlockThumb,
		summary:
			"A browser extension for Chrome and Firefox that limits the time you spend on distracting websites. First built with jQuery, then rebuilt with TypeScript and React, with automated Jest tests, to make it easier to maintain and extend.",
		href: resolve("/dawdle-block"),
	},
	lentokonepeliX: {
		name: "Lentokonepeli-X",
		startYear: 2018,
		thumb: lentokonepelixThumb,
		summary:
			"An online multiplayer game where players fight each other in planes. Written in C+\u2060+ on a self-made game engine, with SFML for graphics and sound and RakNet for networking.",
		href: resolve("/lentokonepeli-x"),
	},
	swagMan: {
		name: "Swag-Man",
		startYear: 2016,
		thumb: swagmanThumb,
		summary:
			"A recreation of the Pac-Man arcade game in Java, with mechanics matching the original.",
		href: resolve("/swag-man"),
	},
	theBouncingBall: {
		name: "TheBouncingBall",
		startYear: 2014,
		thumb: theBouncingBallThumb,
		summary:
			"An Android game where you upgrade a bouncing ball and compete with friends for high scores. Made with Unity, using UnityScript and C#, and published on Google Play.",
		href: resolve("/thebouncingball"),
	},
} satisfies Record<string, Project>
