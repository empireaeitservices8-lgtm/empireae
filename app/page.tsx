import HomepageSections from "./components/HomepageSections";
import Navbar from "./components/Navbar";
import ThreeCanvas from "./components/ThreeCanvas";
import YearHero from "./components/YearHero";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#02040d] text-[#eef4ff]">
      <ThreeCanvas />
      <Navbar />
      <div className="relative z-10">
        <YearHero />
        <HomepageSections />
      </div>
    </main>
  );
}
