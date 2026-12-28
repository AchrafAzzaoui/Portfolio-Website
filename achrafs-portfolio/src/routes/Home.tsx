import HeroSection from "../components/hero/HeroSection";
import ProjectSection from "../components/project/ProjectSection";
import HomeExperienceList from "../components/experience/HomeExperienceList";
import WritingPreview from "../components/writing/WritingPreview";
import ContactSection from "../components/contact/ContactSection";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[67.5rem]">
      <HeroSection />
      <ProjectSection />
      <HomeExperienceList />
      <WritingPreview />
      <ContactSection />
    </div>
  );
}
