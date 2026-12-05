import { TitleCard } from "./src/TitleCard";
import Footer from "./src/Footer";
import { HomeAnalytics } from "./src/HomeAnalytics";
import { HomeScenes } from "./src/HomeScenes";
import { Timeline } from "./src/timeline/Timeline";

export default function Main() {
  return (
    <>
      <TitleCard />
      <HomeAnalytics />
      <HomeScenes />
      <Timeline />
      <Footer />
    </>
  );
}
