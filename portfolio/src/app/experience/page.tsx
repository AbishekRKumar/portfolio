import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceCard } from "@/components/experience-card";
import { professionalExperience, academicSupport } from "@/data/content";

export default function ExperiencePage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Experience"
          title="Applying chemistry expertise through content, mentoring, and workshops"
          description="Roles that demonstrate attention to detail, curriculum leadership, and learner support."
        />
        <div className="mt-8 grid gap-6">
          {professionalExperience.map((item) => (
            <ExperienceCard
              key={item.role}
              title={item.role}
              organization={item.organization}
              duration={item.duration}
              summary={item.summary}
              bullets={item.bullets}
            />
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Academic support"
          title="Peer mentoring & study facilitation"
          description="Complementary roles that build facilitation, leadership, and laboratory coaching skills."
        />
        <div className="mt-8 grid gap-6">
          {academicSupport.map((item) => (
            <ExperienceCard
              key={item.role}
              title={item.role}
              organization={item.organization}
              duration={item.duration}
              summary={item.summary}
              bullets={item.bullets}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
