import { ProjectPage } from "@/app/components/project_page";
import { HYTALE_CARD, JAVA_CARD, GIT_CARD } from "@/app/src/technologies";

export default function Main() {
  return (
    <ProjectPage
      title="Hytale Mod's Collection"
      summary="A collection of Hytale mods developed to extend gameplay systems and improve server customization. Features projects such as daily login rewards, and loot boxes."
      technologies={[HYTALE_CARD, JAVA_CARD, GIT_CARD]}
      links={{
        project_link: "https://www.curseforge.com/members/katsi/projects",
        github_link: "https://github.com/macklosky211/HytaleModsCollection",
      }}
      media={[{ kind: "image", src: "/images/hytale_mods_thumbnail.png", alt: "Hytale Mods Collection" }]}
      details={details}
    />
  );
}

const details = `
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
`;
