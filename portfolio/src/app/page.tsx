import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { StatCard } from "@/components/stat-card";
import { ExperienceCard } from "@/components/experience-card";
import {
  hero,
  stats,
  researchExperience,
  education,
  volunteering,
  memberships,
  projects,
} from "@/data/content";

export default function Home() {
  return (
    <div className="space-y-6 pb-12">
      <Container className="pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              Research-focused portfolio
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              {hero.name}
            </h1>
            <p className="text-xl text-slate-600">{hero.title}</p>
            <p className="text-base text-slate-600">{hero.tagline}</p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={hero.primaryCta.href}
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
              >
                {hero.secondaryCta.label}
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-900/5">
            <SectionHeading
              eyebrow="Latest focus"
              title="Marine systems meet molecular science"
              description="Linking a chemistry honours pathway with marine and environmental research, professional memberships, and science communication."
            />
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <p>{hero.location}</p>
              <p>
                Engaged in literature-driven marine biology research, peer mentoring, and chemistry-focused content
                development for UK exam boards.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Impact snapshots"
          title="Scientific momentum at a glance"
          description="Academic performance, research, outreach, and memberships that anchor Abishek’s trajectory as a future chemist."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Active pursuits"
          title="Research, study, and outreach pillars"
          description="Recent research assistance, honours coursework, volunteer labs, and scientific communities."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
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
          <ExperienceCard
            title={education[0].program}
            organization={education[0].institution}
            duration={education[0].duration}
            summary="Chemistry honours pathway with minors in Physics and Zoology, combining lab immersion with analytical projects."
            bullets={education[0].highlights}
          />
          <ExperienceCard
            title={volunteering[1].role}
            organization={volunteering[1].organization}
            duration={volunteering[1].duration}
            summary="Hands-on DNA technology workshop demonstrating molecular biology techniques to peers."
            bullets={volunteering[1].contributions}
          />
          <ExperienceCard
            title={memberships[0].organization}
            organization={memberships[0].role}
            duration={memberships[0].duration}
            summary={memberships[0].focus}
            bullets={memberships[0].activities}
          />
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Spotlight work"
          title="Selected projects & writing"
          description="A mix of research artefacts, curriculum design, and science communication pieces."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-slate-900">{project.title}</h3>
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  {project.timeframe}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{project.summary}</p>
              {project.tags && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {project.link && (
                <Link
                  href={project.link}
                  target="_blank"
                  className="mt-4 inline-flex items-center text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4"
                >
                  Read more
                </Link>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
