import type { Picture } from "@sveltejs/enhanced-img"
import dawdleBlockThumb from "#lib/images/dawdle-block-thumb.png?w=64&enhanced"
import lentokonepelixThumb from "#lib/images/lentokonepeli-x-thumb.png?w=64&enhanced"
import matopeliThumb from "#lib/images/matopeli-thumb.png?w=192;128;64&enhanced"
import swagmanThumb from "#lib/images/swag-man-thumb.png?w=64&enhanced"
import theBouncingBallThumb from "#lib/images/thebouncingball-thumb.png?w=64&enhanced"
import { resolve } from "$app/paths"

export interface Project {
	name: string
	startYear: number
	thumb: Picture
	summary: string
	href: string
}

export const projects = {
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
			"An online multiplayer game where players fight each other in planes. Written in C++ on a self-made game engine that handles physics and collisions, with SFML for graphics and sound and RakNet for networking.",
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
