import Image from "next/image";
import type { Highlight, Project } from "../projects";
import { drawBlueprint } from "./draw/blueprint";
import { drawTelemetry } from "./draw/telemetry";
import { drawIsland } from "./draw/island";
import type { DrawFn } from "./draw/types";
import styles from "./highlights.module.css";

type Scene = Highlight["scene"];

/** Per-scene look: canvas background, root class, chip skin, "Read more" arrow. */
export const SCENES: Record<Scene, { draw: DrawFn; className: string; chip: string; arrow: string; flip: boolean; panel: boolean }> = {
  blueprint: { draw: drawBlueprint, className: styles.blueprint, chip: styles.blueprintChip, arrow: "READ MORE →", flip: false, panel: false },
  telemetry: { draw: drawTelemetry, className: styles.telemetry, chip: styles.telemetryChip, arrow: "Read more →", flip: true, panel: false },
  island: { draw: drawIsland, className: styles.island, chip: styles.islandChip, arrow: "Read more ▸", flip: false, panel: true },
};

function Picture({ project }: { project: Project }) {
  if (!project.media || project.media.kind !== "image") return null;
  return (
    <div className={styles.media}>
      <Image src={project.media.src} alt={project.name} fill sizes="(max-width: 767px) 90vw, 45vw" className="object-cover" />
    </div>
  );
}

/** The framed media beside each scene's text: taped print, archived browser window, or gold frame. */
export function SceneMedia({ project, scene }: { project: Project; scene: Scene }) {
  if (scene === "blueprint") {
    return (
      <div className={`${styles.taped} ${styles.pop}`}>
        <Picture project={project} />
        <span>the real thing, {project.date.slice(0, 4)}</span>
      </div>
    );
  }
  if (scene === "telemetry") {
    return (
      <div className={`${styles.win} ${styles.pop}`}>
        <div className={styles.bar}>
          <i /><i /><i />&nbsp; mouflon.dev/dashboard <span className={styles.archived}>archived</span>
        </div>
        <Picture project={project} />
      </div>
    );
  }
  return (
    <div className={`${styles.frame} ${styles.pop}`}>
      <Picture project={project} />
    </div>
  );
}
