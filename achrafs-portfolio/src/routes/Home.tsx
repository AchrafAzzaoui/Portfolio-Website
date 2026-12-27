import HeroSection from "../components/hero/HeroSection";
import AboutExperience from "../components/layout/AboutExperience";
import ProjectSection from "../components/project/ProjectSection";
import SkillsSection from "../components/skill/SkillsSection";
import GithubStatsSection from "../components/github/GithubStatsSection";
import ContactForm from "../components/contact/ContactSection";
import WritingPreview from "../components/writing/WritingPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutExperience />
      <SkillsSection />
      <ProjectSection />
      <WritingPreview />
      <GithubStatsSection />
      <ContactForm />
    </>
  );
}
