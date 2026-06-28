const IMAGES = [
  "/images/shaders/noisy_grid.mp4",
  "/images/shaders/fractal_0.mp4",
  "/images/shaders/folding_hexes.mp4",
  "/images/shaders/hex_tunnel.mp4",
  "/images/shaders/terrain_0.mp4",
  "/images/shaders/terrain_1.mp4",
  "/images/shaders/squiggle_white.mp4",
  "/images/shaders/squiggle_black.mp4",
  "/images/shaders/warpy_noise.mp4",
  "/images/shaders/squiggle_pink.mp4",
];

export default function Main() {
  return (
    <>
      <span className="text-primary-white-100">
        Everything your seeing is a short preview of some shader Ive made using the Godot engine&apos;s GLSL feature, most of my shaders have lots of fun parameters that can be adjusted to create cool effects but I have no idea how I would even showcase those so unfortunately you&apos;ll have to contact me if you would like to see anything in particular!<br />
        Note: These are all done on simple 2d planes, any 3d looking effect is done through an effect known as ray-marching.<br />
        Also credits go to:<br />
        - <a href="https://iquilezles.org/">https://iquilezles.org/</a> - helped me learn MANY of the techniques around raymarching.<br />
        - <a href="https://jbaker.graphics/writings/DEC.html">https://jbaker.graphics/writings/DEC.html</a> - provided the math behind the cool fractal in the second video! and provided good reference for most primitive shapes I used in a lot of my raymarching shaders.
      </span>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 px-2">
        {IMAGES.map((s, i) => (
          <video key={i} autoPlay loop muted playsInline className="w-full h-full object-cover rounded-xl">
            <source src={s} type="video/mp4" />
          </video>
        ))}
      </div>
    </>
  );
}
