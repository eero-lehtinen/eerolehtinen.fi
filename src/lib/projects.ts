import dawdleBlockThumb from "#lib/images/dawdle-block-thumb.png"
import lentokonepelixThumb from "#lib/images/lentokonepeli-x-thumb.png"
import matopeliThumb from "#lib/images/matopeli-thumb.png"
import swagmanThumb from "#lib/images/swag-man-thumb.png"
import theBouncingBallThumb from "#lib/images/thebouncingball-thumb.png"
import { resolve } from "$app/paths"

export interface Project {
	name: string
	startYear: number
	thumb: string
	summary: string
	href: string
}

export const projects = {
	matopeli: {
		name: "Matopeli",
		startYear: 2024,
		thumb: matopeliThumb,
		summary:
			"A twin-stick horde survival multiplayer shooter where you play as a centipede. Written in Rust on the Bevy engine, targeting PC, Android and iOS.",
		href: resolve("/matopeli"),
	},
	dawdleBlock: {
		name: "Dawdle Block",
		startYear: 2019,
		thumb: dawdleBlockThumb,
		summary:
			"A browser extension for limiting time spent on unproductive sites, published for Chrome and Firefox. First written with jQuery, then partly rewritten in TypeScript with Preact, Material-UI, Webpack and Jest.",
		href: resolve("/dawdle-block"),
	},
	lentokonepeliX: {
		name: "Lentokonepeli-X",
		startYear: 2018,
		thumb: lentokonepelixThumb,
		summary:
			"A multiplayer arena shooter with planes, written in C++ on a game engine built from scratch. SFML handles rendering and audio, RakNet the realtime networking.",
		href: resolve("/lentokonepeli-x"),
	},
	swagMan: {
		name: "Swag-Man",
		startYear: 2016,
		thumb: swagmanThumb,
		summary:
			"A Pac-Man clone written in Java in about two weeks, with the goal of imitating the original as closely as possible.",
		href: resolve("/swag-man"),
	},
	theBouncingBall: {
		name: "TheBouncingBall",
		startYear: 2015,
		thumb: theBouncingBallThumb,
		summary:
			"An Android game made with Unity, scripted in UnityScript and C#, and published on Google Play.",
		href: resolve("/thebouncingball"),
	},
} satisfies Record<string, Project>
