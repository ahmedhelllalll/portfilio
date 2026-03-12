import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/Sections/AboutSection";
import SkillsSection from "@/components/Sections/SkillsSection";
import ProjectsSection from "@/components/Sections/ProjectsSection";
import ContactSection from "@/components/Sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black w-full overflow-hidden text-white font-sans selection:bg-[#00E5FF]/30">
      <Navbar />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
