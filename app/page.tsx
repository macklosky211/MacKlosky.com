import { TitleCard } from "./src/TitleCard";
import { PreviewCardLink, ProjectPreviewCard } from "./src/ProjectPreviewCard";
import Footer from "./src/Footer";

export default function Main() {
  return (
    <>
      <TitleCard />
      <ProjectSection>
        <ProjectCards />
      </ProjectSection>
      <Footer />
    </>
  );
}

/* Languages */
const C_CARD = { name: "C", bg_color: "#4A6FA5", txt_color: "#eef7fa" };
const JAVA_CARD = { name: "Java", bg_color: "#4A6FA5", txt_color: "#eef7fa" };
const GDSCRIPT_CARD = { name: "GDscript", bg_color: "#4A6FA5", txt_color: "#eef7fa" };
const JAVASCRIPT_CARD = { name: "JavaScript", bg_color: "#4A6FA5", txt_color: "#eef7fa" };
const GLSL_CARD = { name: "GLSL", bg_color: "#4A6FA5", txt_color: "#eef7fa" }

/* Databases / Tools */
const POSTGRES_CARD = { name: "Postgres", bg_color: "#6A8F3D", txt_color: "#eef7fa" };
const CLICKHOUSE_CARD = { name: "Clickhouse", bg_color: "#6A8F3D", txt_color: "#eef7fa" };

/* Hardware */
const B13_CARD = { name: "13B Renesis", bg_color: "#2F8F83", txt_color: "#eef7fa" };

/* Tools */
const BLENDER_CARD = { name: "Blender", bg_color: "#6B5B95", txt_color: "#eef7fa" };
const ADOBE_SUBSTANCE_CARD = { name: "Adobe Substance Painter", bg_color: "#6B5B95", txt_color: "#eef7fa" };
const ASEPRITE_CARD = { name: "Aseprite", bg_color: "#6B5B95", txt_color: "#eef7fa" };

/* VCS */
const LORE_CARD = { name: "Lore", bg_color: "#2f9c8a", txt_color: "#eef7fa" }
const GIT_CARD = { name: "Git", bg_color: "#2f9c8a", txt_color: "#eef7fa" }

/* Platforms / Libraries*/
const ARDUINO_CARD = { name: "Arduino", bg_color: "#9C6B2F", txt_color: "#eef7fa" };
const DISCORD_CARD = { name: "Discord.js", bg_color: "#9C6B2F", txt_color: "#eef7fa" };
const HYTALE_CARD = { name: "Hytale", bg_color: "#9C6B2F", txt_color: "#eef7fa" };
const GODOT_CARD = { name: "Godot", bg_color: "#9C6B2F", txt_color: "#eef7fa" };



type ProjectSectionProps = {
  children?: React.ReactNode;
}



export function ProjectSection({ children }: ProjectSectionProps) {
  const mem = process.memoryUsage();
  console.log({
    heapUsed: `${Math.round(mem.heapUsed / 1024 / 1024)}MB`,
    heapTotal: `${Math.round(mem.heapTotal / 1024 / 1024)}MB`,
    rss: `${Math.round(mem.rss / 1024 / 1024)}MB`,
  });
  return (
    <section id="ProjectSection" className="w-full bg-primary-blue-500 text-primary-white-200 py-20">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-7xl font-bold text-center mb-16 text-primary-white-100 text-shadow-lg">Projects</h1>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 justify-items-center">
          {children}
        </div>
      </div>
    </section>
  );
}

export function ProjectCards() {
  return (
    <>
      <ProjectPreviewCard
        project_name={"FLNDR: Floundering about"}
        image_url="/images/flounder_thumbnail.png"
        project_link="https://hollowhunts.itch.io/floundering-about"
        technologies={[GODOT_CARD, ASEPRITE_CARD, GDSCRIPT_CARD, LORE_CARD]}
        preview_content={{
          project_description: (
            <span>
              A very basic game created for the The Very Serious Juniper Dev Game Jam.
              Created with my friend <PreviewCardLink href="https://github.com/Abarr27" target="_blank">@Abarr27</PreviewCardLink>
            </span>
          )
        }}
      />
      <ProjectPreviewCard
        project_name="Godot Shader Collection"
        video_url="/images/shaders/noisy_grid.mp4"
        technologies={[GODOT_CARD, GLSL_CARD, GIT_CARD]}
        sub_page_url="shaders"
        preview_content={{
          project_description: "A collection of custom shaders written in GLSL for Godot, exploring various visual effects and rendering techniques.",
        }}
      />
      <ProjectPreviewCard
        project_name="Rotary Engine Compression Tester"
        image_url="/images/RotaryCompressionTesterThumbnail.png"
        technologies={[ARDUINO_CARD, C_CARD, B13_CARD, GIT_CARD]}
        github_link="https://github.com/macklosky211/rotary-compression-tester"
        sub_page_url="rotary_project"
        preview_content={{
          project_description: "A hardware and software tool used to measure compression across individual chambers in a rotary engine for diagnostics and engine health analysis.",
          project_description_subtext: "My RX8 was, in fact, not okay..."
        }}
      />
      <ProjectPreviewCard
        project_name="Mouflon.dev"
        image_url="/images/Mouflon_thumbnail.png"
        technologies={[HYTALE_CARD, JAVA_CARD, POSTGRES_CARD, CLICKHOUSE_CARD, GIT_CARD]}
        // project_link="https://mouflon.dev"
        preview_content={{
          project_description: <>
            <span>
              A full-stack SaaS platform built to collect, store, and visualize telemetry
              data from Hytale servers, designed with scalability and heavy database usage in mind.
              Created with my brother: <PreviewCardLink href="https://benklosky.com" target="_blank">@BenKlosky.com</PreviewCardLink>
              <br />
              NOTE: this project is no longer live.
              <br />
              If you wish to view the source code please reach out to me directly.
            </span>
          </>,
          project_description_subtext: "Lots of SQL."
        }}
      />
      <ProjectPreviewCard
        project_name="Gladiator Arena Browser Game"
        image_url="/images/gladiator_arena_thumbnail.png"
        technologies={[GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD]}
        project_link="https://hollowhunts.itch.io/cs-325-project"
        github_link="https://github.com/macklosky211/cs-325-project"
        sub_page_url="arena_game"
        preview_content={{
          project_description: "A browser-based arena fighting game focused on momentum-driven movement and combo-based combat, created as part of a school project."
          // project_description_subtext:""
        }}
      />
      <ProjectPreviewCard
        project_name="Hytale Mod's Collection"
        image_url="/images/hytale_mods_thumbnail.png"
        technologies={[HYTALE_CARD, JAVA_CARD, GIT_CARD]}
        project_link="https://www.curseforge.com/members/katsi/projects"
        github_link="https://github.com/macklosky211/HytaleModsCollection"
        sub_page_url="hytale_mods"
        preview_content={{
          project_description: "A collection of Hytale mods developed to extend gameplay systems and improve server customization. Features projects such as daily login rewards, and loot boxes.",
          project_description_subtext: "500+ users!"
        }}
      />
      <ProjectPreviewCard
        project_name="GMTK Game Jam - F.A.M"
        image_url="/images/FAM_thumbnail.png"
        technologies={[GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD]}
        project_link="https://hollowhunts.itch.io/forced-action-manipulator"
        preview_content={{
          project_description:
            <span>
              A puzzle game built in four days for the GMTK Game Jam.
              Created with my friend
              <PreviewCardLink href="https://github.com/Abarr27" target="_blank">@Abarr27</PreviewCardLink>
            </span>,
          project_description_subtext: "I'm sorry about the 'music' I created..."
        }}
      />
      <ProjectPreviewCard
        project_name="Stratos"
        image_url="/images/Stratos_thumbnail.png"
        technologies={[GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, GIT_CARD]}
        github_link="https://github.com/macklosky211/Stratos"
        sub_page_url="stratos"
        preview_content={{
          project_description: "A movement-based arena shooter featuring peer-to-peer multiplayer, built to explore fast traversal mechanics and networking fundamentals.",
          project_description_subtext: "P2P networking included!"
        }}
      />
      <ProjectPreviewCard
        project_name="Fair Role Distributor Discord Bot"
        image_url="/images/Fair_Role_Distro_thumbnail.png"
        technologies={[DISCORD_CARD, JAVASCRIPT_CARD, GIT_CARD]}
        github_link="https://github.com/macklosky211/Fair-Role-Distributor-Discord-Bot"
        sub_page_url="discord_bot"
        preview_content={{
          project_description: "A Discord bot that fairly distributes roles using a time based priority system.",
          project_description_subtext: "There's a full priority system!"
        }}
      />
    </>
  );
}
