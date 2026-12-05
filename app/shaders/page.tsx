import { ProjectPage } from "@/app/components/project_page";
import { GODOT_CARD, GLSL_CARD, GIT_CARD } from "@/app/src/technologies";

const IMAGES = [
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

export default function Main() {
  return (
    <ProjectPage
      title="Godot Shader Collection"
      summary="A collection of custom shaders written in GLSL for Godot, exploring various visual effects and rendering techniques."
      technologies={[GODOT_CARD, GLSL_CARD, GIT_CARD]}
      media={IMAGES.map((m) => ({ kind: "video" as const, ...m }))}
      details={details}
    />
  );
}

const details = `
Everything you're seeing is a short preview of a shader I've made using the Godot engine's GLSL feature. Most of my shaders have lots of fun parameters that can be adjusted to create cool effects, but I have no idea how I would even showcase those, so unfortunately you'll have to contact me if you would like to see anything in particular!

*Note:* These are all done on simple 2D planes. Any 3D-looking effect is done through an effect known as ray-marching.

**Credits**

- [iquilezles.org](https://iquilezles.org/): helped me learn many of the techniques around ray-marching.
- [jbaker.graphics](https://jbaker.graphics/writings/DEC.html): provided the math behind the fractal in the second video, and good reference for most primitive shapes I used in my ray-marching shaders.
`;
