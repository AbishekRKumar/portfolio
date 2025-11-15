import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ExperienceCard } from "@/components/experience-card";
import { academicSupport, education, hero, skills } from "@/data/content";

export default function AboutPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="About"
          title="Chemistry grounding with interdisciplinary curiosity"
          description="An honours pathway that bridges chemistry, marine systems, and science communication while developing rigorous research habits."
        />
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-base leading-relaxed text-slate-700">
            <p>
              I am {hero.name}, a BSc (Hons) Natural Sciences undergraduate specialising in Chemistry at the Open
              University of Sri Lanka. My studies pair laboratory immersion with minors in Physics and Zoology, giving me
              a systems-level view of how molecules drive biological and environmental change.
            </p>
            <p>
              Marine ecology, antimicrobial stewardship, and the translation of chemistry into public health solutions
              fascinate me. Whether conducting literature reviews on zooplankton, building workshop materials, or
              mentoring peers, I apply the same curiosity that first drew me into science: connect the dots, ask better
              questions, and communicate clearly.
            </p>
            <p>
              Beyond lectures, I engage with international scientific societies, contribute to DNA technology workshops,
              and publish reflective writing that makes science relatable. This mix of academic rigour and public-facing
              storytelling shapes my ambition to pursue research at the intersection of chemistry and environmental
              resilience.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-inner">
            <h3 className="text-lg font-semibold text-slate-900">What drives my work</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>Linking molecular behaviour to ecological impact.</li>
              <li>Amplifying access to high-quality science resources across Sri Lanka and beyond.</li>
              <li>Supporting classmates through PASS mentoring and workshop facilitation.</li>
              <li>Bringing together research, teaching, and communication for broader public value.</li>
            </ul>
          </div>
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Education"
          title="Structured training in chemistry and allied sciences"
          description="Coursework highlights, GPA, and academic support activities."
        />
        <div className="mt-8 grid gap-6">
          {education.map((item) => (
            <ExperienceCard
              key={item.program}
              title={item.program}
              organization={item.institution}
              duration={item.duration}
              summary={item.highlights[0]}
              bullets={item.highlights.slice(1)}
            />
          ))}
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

      <Container>
        <SectionHeading
          eyebrow="Toolbox"
          title="Laboratory, research, and communication strengths"
          description="Capabilities that help me translate chemistry into real-world impact."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="rounded-2xl border border-slate-200 bg-white/80 p-6">
              <h3 className="text-lg font-semibold capitalize text-slate-900">{category}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
