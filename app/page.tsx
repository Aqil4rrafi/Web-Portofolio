import { Footer } from "@/src/components/layout/footer";
import { Navbar } from "@/src/components/layout/navbar";
import { About } from "@/src/components/sections/about";
import { Contact } from "@/src/components/sections/contact";
import { EducationAchievements } from "@/src/components/sections/education-achievements";
import { Experience } from "@/src/components/sections/experience";
import { Hero } from "@/src/components/sections/hero";
import { Projects } from "@/src/components/sections/projects";
import { Skills } from "@/src/components/sections/skills";
import { AmbientCanvas } from "@/src/components/ui/ambient-canvas";
import { profileStructuredData } from "@/src/data/seo";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--fg-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <AmbientCanvas />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <EducationAchievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
