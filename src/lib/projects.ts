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
			"A multiplayer shooter where you play as a centipede fighting off hordes of enemies. Written in Rust with the Bevy game engine, so that the same code runs on PC, Android and iOS.",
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
			"An online multiplayer game where players fight each other in planes. Written in C++ on a self-made game engine that handles physics and collisions, with SFML for graphics and sound and RakNet for keeping the players in sync over the network.",
		href: resolve("/lentokonepeli-x"),
	},
	swagMan: {
		name: "Swag-Man",
		startYear: 2016,
		thumb: swagmanThumb,
		summary:
			"A faithful recreation of the classic Pac-Man arcade game, written in Java. All the original game mechanics are rebuilt from scratch to match the original as closely as possible.",
		href: resolve("/swag-man"),
	},
	theBouncingBall: {
		name: "TheBouncingBall",
		startYear: 2015,
		thumb: theBouncingBallThumb,
		summary:
			"A mobile game for Android where you power up a bouncing ball with upgrades and compete with friends for high scores. Made with the Unity game engine, scripted in UnityScript and C#, and published on Google Play.",
		href: resolve("/thebouncingball"),
	},
} satisfies Record<string, Project>
