import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceCard } from "@/components/experience-card";
import { memberships, projects, researchExperience } from "@/data/content";

const scientificMemberships = memberships.slice(0, 5);
const researchProjects = projects.filter((project) =>
  ["Marine Zooplankton Knowledge Base", "AMR Awareness Commentary"].includes(project.title)
);

export default function ResearchPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Research"
          title="Building a portfolio of environmentally conscious chemistry"
          description="From marine zooplankton studies to antimicrobial stewardship, each project deepens fluency in literature analysis, critical thinking, and science communication."
        />
        <div className="mt-8 grid gap-6">
          {researchExperience.map((item) => (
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
          eyebrow="Focus areas"
          title="Themes I investigate"
          description="Key threads guiding current reading, coursework, and collaborations."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {researchProjects.map((project) => (
            <article key={project.title} className="rounded-2xl border border-slate-200 bg-white/80 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                <span className="text-xs uppercase tracking-wide text-slate-500">{project.timeframe}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  className="mt-4 inline-flex text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4"
                >
                  View article
                </a>
              )}
            </article>
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Professional communities"
          title="Memberships that extend my learning"
          description="Active involvement in societies focused on chemical safety, microbiology, engineering, and antimicrobial research."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {scientificMemberships.map((membership) => (
            <article
              key={membership.organization}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{membership.organization}</h3>
                  <p className="text-sm text-slate-500">{membership.role}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {membership.duration}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{membership.focus}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {membership.activities.map((activity) => (
                  <li key={activity} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
              {membership.credentialId && (
                <p className="mt-4 text-xs font-mono text-slate-500">
                  Credential ID: {membership.credentialId}
                </p>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
