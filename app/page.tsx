import { PortfolioShell } from "@/components/PortfolioShell";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { RecommendationsSection } from "@/components/sections/RecommendationsSection";
import { profile } from "@/data/content";

export default function Home() {
  return (
    <PortfolioShell
      name={profile.name}
      role={profile.role}
      location={profile.location}
      panels={{
        about: <AboutSection />,
        skills: <SkillsSection />,
        experience: <ExperienceSection />,
        projects: <ProjectsSection />,
        blog: <BlogSection />,
        recommendations: <RecommendationsSection />,
      }}
    />
  );
}
