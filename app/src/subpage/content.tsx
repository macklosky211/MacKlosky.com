// Sub page copy, keyed by project id. Shared facts (name, tech, links, media, tagline) come from PROJECTS.
// Copy drafted from Mac's write-ups and proofread by Mac (spec: docs/superpowers/specs/2026-12-04-sub-pages-design.md).

export type SubPageStat = { value: string; label: string; bad?: boolean };
export type SubPageContent = {
  /** One sentence, at most 25 words. */
  summary: string;
  /** At most 3; empty means no stats strip. */
  stats: SubPageStat[];
  built: string[];
  cameOut: string[];
  learned: string[];
  /** Markdown, shown collapsed under "Full write-up". */
  writeup?: string;
  /** Shown in place of the write-up when there is none. */
  note?: string;
  /** "square": the media is a square image (an icon), shown 1:1 instead of cropped wide. */
  mediaFit?: "square";
  /** Replaces the single media slot with a video grid. */
  gallery?: { src: string; alt: string }[];
};

const GALLERY = [
  { src: "/images/shaders/noisy_grid.mp4", alt: "Noisy grid shader" },
  { src: "/images/shaders/fractal_0.mp4", alt: "Ray-marched fractal shader" },
  { src: "/images/shaders/folding_hexes.mp4", alt: "Folding hexes shader" },
  { src: "/images/shaders/hex_tunnel.mp4", alt: "Hex tunnel shader" },
  { src: "/images/shaders/terrain_0.mp4", alt: "Terrain shader, first variation" },
  { src: "/images/shaders/terrain_1.mp4", alt: "Terrain shader, second variation" },
  { src: "/images/shaders/squiggle_white.mp4", alt: "White squiggle shader" },
  { src: "/images/shaders/squiggle_black.mp4", alt: "Black squiggle shader" },
  { src: "/images/shaders/warpy_noise.mp4", alt: "Warpy noise shader" },
  { src: "/images/shaders/squiggle_pink.mp4", alt: "Pink squiggle shader" },
];

const WRITEUPS = WRITEUPS_INIT();

export const SUB_PAGES: Record<string, SubPageContent> = {
  "rotary": {
    summary: "A homemade compression tester that reads each rotor face separately, so you can tell which face is the problem.",
    stats: [{ value: "54.7", label: "Face 1", bad: true }, { value: "53.7", label: "Face 2", bad: true }, { value: "58.6", label: "Face 3", bad: true }],
    built: [
      "An Arduino Nano and a 0–200 PSI sensor that screw into the spark plug hole",
      "A sampling loop fast enough to catch each face's peak while cranking",
      "Results on a tiny screen at the end of the test, so no filming a gauge",
      "One button to test again, no power cycling",
    ],
    cameOut: [
      "It worked. Every face read under 60 PSI, on both rotors",
      "Under 60 is basically a non-working rotary engine",
    ],
    learned: [
      "Getting an airtight seal between the adapter and the fitting was harder than the code",
      "How fast you sample matters more than how precise each reading is",
    ],
    writeup: WRITEUPS["rotary"],
  },
  "mouflon": {
    summary: "A telemetry platform for Hytale servers, built with my brother Ben. It collected, stored and graphed server stats.",
    stats: [{ value: "2", label: "Databases" }, { value: "~1 month", label: "Live" }],
    built: [
      "A server plugin (basically a game mod) that collected live stats from Hytale servers",
      "Postgres for the website side, ClickHouse for fast access to a lot of telemetry",
      "Dashboards for players online, TPS and more",
    ],
    cameOut: [
      "Live for about a month",
      "We couldn't get users, and we ran out of budget",
    ],
    learned: [
      "A lot of database tooling",
      "Reverse engineering Java applications (Hytale itself)",
    ],
    note: "No longer live. Want to see the code? Reach out.",
  },
  "hytale-mods": {
    mediaFit: "square",
    summary: "A few Hytale server mods (loot boxes, daily rewards and the library they share), with 750+ downloads.",
    stats: [{ value: "750+", label: "Downloads" }, { value: "3", label: "Mods" }],
    built: [
      "KatsiLib: a shared library that handles JSON config, so the other mods don't repeat it",
      "RewardBoxes: loot crates you open with keys, with rewards set by the server",
      "DailyLoginRewards: daily rewards with streaks, which can hand out RewardBoxes",
    ],
    cameOut: [
      "750+ downloads on CurseForge",
      "Not maintained anymore, but it still works as a reference",
    ],
    learned: [
      "How Hytale's server modding works",
      "A shared library early saves a lot of copy-pasting later",
    ],
    writeup: WRITEUPS["hytale-mods"],
  },
  "shaders": {
    summary: "A bunch of GLSL shaders for Godot. Everything that looks 3D is actually ray-marched on a flat 2D plane.",
    stats: [],
    built: [
      "10 shaders with tweakable parameters",
      "3D-looking scenes made with ray-marching on 2D planes",
      "Fractals, terrain, tunnels and noise effects",
    ],
    cameOut: [
      "They look cool, but the parameters are hard to show in a video",
      "Want to see one in particular? Reach out",
    ],
    learned: [
      "Ray-marching, mostly from iquilezles.org",
      "The math behind fractals and signed-distance shapes",
    ],
    writeup: WRITEUPS["shaders"],
    gallery: GALLERY,
  },
  "arena": {
    summary: "A movement-focused arena fighting game for CS325, playable in your browser.",
    stats: [{ value: "1", label: "Dev (everything but the audio)" }, { value: "200 MB", label: "itch.io size limit" }],
    built: [
      "Momentum-based movement inspired by Quake and Blade & Sorcery",
      "Simple state machines for the player and the NPCs",
      "Modular components, so changes stay quick",
    ],
    cameOut: [
      "It's playable on itch.io in a browser",
      "The textures are low-res on purpose to fit itch.io's 200 MB limit",
    ],
    learned: [
      "State machines make AI behavior easier to reason about",
      "Squeezing a 3D game into a browser download",
    ],
    writeup: WRITEUPS["arena"],
  },
  "stratos": {
    summary: "A fast arena shooter with Quake-style movement and peer-to-peer multiplayer.",
    stats: [{ value: "P2P", label: "Multiplayer" }, { value: "Alpha", label: "On hiatus" }],
    built: [
      "Sliding, vaulting and momentum-based movement",
      "Peer-to-peer co-op multiplayer",
      "A modular weapon system: new weapons don't need spawner changes",
    ],
    cameOut: [
      "A working alpha, with mechanics over polish",
      "On hiatus for now",
    ],
    learned: [
      "Networking fundamentals and keeping movement in sync",
      "Keeping data, behavior and spawning separate makes adding things easy",
    ],
    writeup: WRITEUPS["stratos"],
  },
  "discord-bot": {
    summary: "A Discord bot that hands out roles fairly, so the same person doesn't get stuck with the role nobody wants every game.",
    stats: [{ value: "6", label: "Players per game" }, { value: "4", label: "Things it weighs" }],
    built: [
      "React with emojis to say which roles you want",
      "A priority queue (a hand-rolled linked list) picks who gets what",
      "It weighs how long you've waited and how often you've had each role",
      "The poll cleans itself up when it's done",
    ],
    cameOut: [
      "Did its job for our group",
      "More than 6 people at once will probably break it",
    ],
    learned: [
      "\"Fair\" is a lot harder to define than \"random\"",
      "Working with the discord.js event and reaction APIs",
    ],
    writeup: WRITEUPS["discord-bot"],
  },
};

function WRITEUPS_INIT(): Record<string, string> {
  return {
    "rotary": `
A microcontroller-based rotary engine compression testing tool built with Arduino, designed to improve usability and test repeatability over common DIY solutions. The system performs real-time pressure sampling and presents consolidated results directly on an I2C display, eliminating the need for external recording devices or manual data capture.

Unlike many DIY compression testers that rely on video recording of a live display, this project records pressure readings and displays the results at the conclusion of each test. The device also supports repeated testing without requiring a power reset, enabling faster iteration and improved workflow during diagnostics.

This project was developed for relative measurement and comparison rather than absolute pressure accuracy; sensor calibration was intentionally omitted, as the primary goal was identifying compression ranges and trends.

## Features
* Push button test control with no power cycling required between runs
* Optimized sampling loop to capture pressure peaks during cranking
* On-device result storing, allowing for live data readings and post-test summaries without the need for external devices.

## Physical Components
Note: These links were just the first ones that I found when putting together this list. You can easily find cheaper parts with some quick searching.

* [Arduino Nano](https://store-usa.arduino.cc/products/arduino-nano)
* [I2C Display](https://www.amazon.com/Display-SSD1315-Raspberry-WisBlock-Meshtastic/dp/B0DTPFRG8N?th=1) - Note: this can be customized, but I used a 128x64 display.
* [Pressure Transducer (0–200 PSI)](https://www.amazon.com/Pressure-Transducer-Sensor-Voltage-0-200PSI/dp/B0CNS3HKBM)
* [Push Button](https://www.elexp.com/products/6mm-square-tact-momentary-switch-7-mm-button-height-2-pin)
* [Spark Plug Adapter](https://www.summitracing.com/parts/pro-67407)
* [Brass Pipe Fitting](https://www.amazon.com/Brass-Bushing-Female-Pipe-Male/dp/B07RVC9BWY) - Note: You just need some adapter to attach the pressure transducer to the spark plug adapter. This and some J-B Weld worked fine for me, but feel free to experiment.

I highly recommend a breadboard as well. Otherwise, you could 3D print some custom housing, but I just used a breadboard for simplicity.

### You Will Need to Weld the Spark Plug Adapter to the Brass Pipe Fitting
You need a solid airtight seal so that the pressure transducer can work accurately.

## Usage
### Flash the Arduino
**The .ino file presents many different customization options, but also dictates how the Arduino is set for input / output.**

The most important thing when messing with the .ino is to note which pins the button and sensor are meant to be attached to. By default, I specified the D3 pin for the push button and A0 for the pressure transducer. The I2C display should be attached to the A4 & A5 pins.

**It's important to set the screen size (in pixels) correctly; this can be set on lines 22–23.**

I recommend using the Arduino IDE to flash the Arduino after specifying all the variables to your liking. Note: You need to install the Adafruit_SSD1306 & Adafruit_GFX libraries for this project to work.

### Simply Plug and Play
After flashing the Arduino and wiring everything together, you can simply replace your leading spark plugs and press the button to begin testing.
`,
    "hytale-mods": `
## Overview

This repository contains a collection of Hytale server mods created by me as part of a learning and experimentation process with the Hytale modding architecture.
These projects were developed to explore core concepts such as configuration handling, server-side systems, and mod interoperability.
While they are functional and usable, they are not actively maintained and should be considered reference or learning resources.

## Included Mods

### KatsiLib

A shared utility and framework library used by other mods in this collection.

#### Features:

* Centralized JSON configuration loading and saving
* Common utilities and helpers for mod development
* Designed to reduce duplication across mods

### RewardBoxes

A configurable loot-crate system that allows servers to reward players with randomized digital items.

#### Features:

* Customizable reward boxes (loot crates)
* Key-based opening system
* Flexible reward definitions
* Designed for integration with other mods

### DailyLoginRewards

A daily login reward system that incentivizes player retention.

#### Features:

* Configurable daily reward schedules
* Supports streak-based rewards
* Optional integration with RewardBoxes for loot-based rewards
* Server-controlled balancing and customization

## Repository Structure

Each mod is maintained in its own directory within this repository. While the mods are developed together, they are designed to remain logically independent.

Shared functionality is centralized within KatsiLib.

## Usage

Each mod includes its own configuration files and setup instructions. Refer to the individual mod directories for detailed documentation and configuration examples.
`,
    "shaders": `
Everything you're seeing is a short preview of a shader I've made using the Godot engine's GLSL feature. Most of my shaders have lots of fun parameters that can be adjusted to create cool effects, but I have no idea how I would even showcase those, so unfortunately you'll have to contact me if you would like to see anything in particular!

*Note:* These are all done on simple 2D planes. Any 3D-looking effect is done through a technique known as ray-marching.

**Credits**

- [iquilezles.org](https://iquilezles.org/): helped me learn many of the techniques around ray-marching.
- [jbaker.graphics](https://jbaker.graphics/writings/DEC.html): provided the math behind the fractal in the second video, and a good reference for most of the primitive shapes I used in my ray-marching shaders.
`,
    "arena": `
This is a project developed for CS325 using Godot where the goal was to create a simple playable game. I chose to create a movement-focused arena game inspired by games like *Quake* and *Blade & Sorcery*.

## Overview
The project centers around a gladiator-style arena idea, emphasizing momentum, combat flow, and simple but responsive AI. This repository includes all scripts and assets used to implement the core gameplay systems and mechanics.

## Features
* Scene/node-based architecture built on Godot's node system.
* Simple state machines for both the player and NPC behavior.
* Extreme texture compression and optimization to improve performance and fit in a browser.
* Modular, component-based scripts to allow for easy future development and quick changes.

## Running the project | Usage

> To simply play the game, it is available at: [https://hollowhunts.itch.io/cs-325-project](https://hollowhunts.itch.io/cs-325-project)

1. Clone the repo 'git clone https://github.com/macklosky211/cs-325-project.git'
2. Open Godot (>= 4.1)
3. Import the cloned project folder
4. Open the project and press 'play' to run the game

## Notes

* This game was created in its entirety by me; the only exception is the audio.
* The art is lower quality on purpose because of itch.io's 200 MB maximum file size, so only extremely low-resolution textures could be included.
`,
    "stratos": `
## Multiplayer Arena FPS – Alpha

Stratos is a fast-paced multiplayer arena shooter inspired by games like Quake and Straftat, with a focus on advanced movement mechanics and extensible gameplay systems. The project was built as a gameplay and systems-focused prototype, emphasizing modular design, responsiveness, and multiplayer support.

## Features

### Advanced Player Movement
* High-speed arena movement inspired by classic FPS design
* Sliding and vaulting mechanics for fluid traversal
* Momentum-preserving movement tuned for competitive pacing

### Multiplayer (Co-op)
* P2P networked multiplayer gameplay
* Player movement and combat systems built with multiplayer synchronization in mind

### Modular Weapon System
* Fully modular weapon architecture
* Weapon spawners are configurable to spawn any weapon type
* New weapons can be added without modifying spawner logic
* Clean separation between weapon behavior, data, and spawning logic

### Arena-Style Combat
* Fast weapon swaps and pickups
* Spawn-based weapon acquisition
* Designed for replayable, skill-driven combat encounters

## Project Status

This project is on hiatus and the current alpha primarily serves as a gameplay systems and multiplayer prototype. Visual polish and content depth were intentionally deprioritized in favor of core mechanics, architecture, and iteration speed.

## Repository Notes

* This repository contains the full game source code
* Assets and systems are organized to support rapid iteration
* Intended for portfolio and technical review purposes
`,
    "discord-bot": `
A Discord bot built with **discord.js** that lets users react to a message to choose preferred roles, then automatically distributes those roles in a fair and weighted way using a custom priority system.

> Note: this bot will work with fewer than 6 people, but you'll encounter issues such as roles not being filled with fewer than 3 people.
> This bot was only designed to work with up to 6 people and will likely break if more than 6 people attempt to use it simultaneously.

## Features

- **Reaction-based role preferences**
- **Weighted role distribution**
  - Prioritizes users who have waited longest
  - Balances assignments based on past selections
- **Custom role caps** via command input
- **One-click distribution trigger**
- **Self-cleaning polls** (delete when finished)

## How It Works

1. A slash command creates a **poll message**
2. Users react with emojis to indicate role preferences
3. When the trigger emoji is used, the bot:
   - Sorts users using a priority queue (custom linked list)
   - Assigns roles based on:
     - User preferences
     - Time since last selection
     - How often they were selected before
     - Role limits
4. The message is edited to show final role assignments
`,
  };
}
