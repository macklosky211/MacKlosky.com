import { ProjectPage } from "@/app/components/project_page";
import { GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD } from "@/app/src/technologies";

export default function Main() {
  return (
    <ProjectPage
      title="Gladiator Arena Browser Game"
      summary="A browser-based arena fighting game focused on momentum-driven movement and combo-based combat, created as part of a school project."
      technologies={[GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD]}
      links={{
        project_link: "https://hollowhunts.itch.io/cs-325-project",
        github_link: "https://github.com/macklosky211/cs-325-project",
      }}
      media={[{ kind: "image", src: "/images/gladiator_arena_thumbnail.png", alt: "Gladiator Arena Browser Game" }]}
      details={details}
    />
  );
}

const details = `
This is a project developed for CS325 using Godot where the goal was to create a simple playable game. I choose to create a movement focused arena game inspired by games like *Quake* and *Blades & Sorcery*.

## Overview
The project centers around a gladiator-style arena idea, emphasizing momentum, combat flow, and simple but responsive AI. This repository includes all scripts and assets used to implement the core gameplay systems and mechanics.

## Features
* Scene/Node based architecture based on Godots node system.
* Simple state machines for both the player and NPC behavior.
* Extreme texture compression and optimization to leverage performance and fit on a browser.
* Modular component based scripts to allow for easy future development and quick changes.

## Running the project | Usage

> To simply play the game, it is available at: [https://hollowhunts.itch.io/cs-325-project](https://hollowhunts.itch.io/cs-325-project)

1. Clone the repo 'git clone https://github.com/macklosky211/cs-325-project.git'
2. Open Godot (>= 4.1)
3. Import the cloned project folder
4. Open the project and press 'play' to run the game

## Notes

* This game was created in its entirety by myself, the only exception is the audio.
* The art was of lower quality on purpose due to the limitations of Itch.io maximum file size of 200mb, so only extremely low resolution textures could be included.
`;
