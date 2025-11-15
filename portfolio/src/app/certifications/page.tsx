import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { certifications } from "@/data/content";

export default function CertificationsPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Licenses & certifications"
          title="Formal training and recognitions"
          description="Badges that reinforce public health awareness, analytical rigour, and professional standards."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certifications.map((certification) => (
            <article
              key={certification.title}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">{certification.title}</h3>
              <p className="text-sm text-slate-500">{certification.issuer}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-slate-500">
                Issued {certification.issued}
                {certification.expires ? ` · Expires ${certification.expires}` : ""}
              </p>
              {certification.skills && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {certification.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              {certification.credentialId && (
                <p className="mt-4 text-xs font-mono text-slate-500">
                  Credential ID: {certification.credentialId}
                </p>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
