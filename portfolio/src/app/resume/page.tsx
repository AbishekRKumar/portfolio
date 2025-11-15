import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import {
  contactInfo,
  education,
  professionalExperience,
  researchExperience,
  volunteering,
  certifications,
} from "@/data/content";

export default function ResumePage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Resume"
          title="Snapshot of qualifications"
          description="Download the PDF or explore the web-native version below."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/Abishek_Rathnakumar_CV.pdf"
            className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow"
          >
            Download PDF
          </Link>
          <Link
            href="mailto:abi.kumar6324@gmail.com"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700"
          >
            Email Abishek
          </Link>
        </div>
      </Container>

      <Container>
        <SectionHeading eyebrow="Contact" title="At a glance" />
        <div className="mt-6 grid gap-4 text-sm text-slate-700 md:grid-cols-2">
          <p>
            <span className="font-semibold text-slate-900">Email:</span> {contactInfo.email}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Phone:</span> {contactInfo.phone}
          </p>
          <p>
            <span className="font-semibold text-slate-900">Location:</span> {contactInfo.location}
          </p>
          <p>
            <span className="font-semibold text-slate-900">LinkedIn:</span>{" "}
            <Link href={contactInfo.linkedin} className="text-slate-900 underline">
              Profile
            </Link>
          </p>
        </div>
      </Container>

      <Container>
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="mt-6 grid gap-6">
          {education.map((item) => (
            <article key={item.program} className="rounded-2xl border border-slate-200 bg-white/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.program}</h3>
                  <p className="text-sm text-slate-500">{item.institution}</p>
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-500">{item.duration}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading eyebrow="Experience" title="Research & professional roles" />
        <div className="mt-6 grid gap-6">
          {researchExperience.concat(professionalExperience).map((item) => (
            <article key={`${item.role}-${item.organization}`} className="rounded-2xl border border-slate-200 bg-white/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                  <p className="text-sm text-slate-500">{item.organization}</p>
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-500">{item.duration}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">{item.summary}</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {item.bullets?.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-900" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading eyebrow="Service" title="Volunteering & outreach" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {volunteering.map((item) => (
            <article key={item.role} className="rounded-2xl border border-slate-200 bg-white/80 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.role}</h3>
                  <p className="text-sm text-slate-500">{item.organization}</p>
                </div>
                <span className="text-xs uppercase tracking-wide text-slate-500">{item.duration}</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {item.contributions.map((contribution) => (
                  <li key={contribution} className="flex gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading eyebrow="Certifications" title="Selected credentials" />
        <div className="mt-6 grid gap-4 text-sm text-slate-700">
          {certifications.map((certification) => (
            <div key={certification.title} className="rounded-2xl border border-slate-200 bg-white/80 p-4">
              <p className="font-semibold text-slate-900">{certification.title}</p>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                {certification.issuer} · {certification.issued}
                {certification.expires ? ` · Expires ${certification.expires}` : ""}
              </p>
              {certification.credentialId && (
                <p className="text-xs font-mono text-slate-500">ID: {certification.credentialId}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
