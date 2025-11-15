import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { volunteering, memberships } from "@/data/content";

export default function VolunteeringPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Volunteering"
          title="Workshops, outreach, and humanitarian service"
          description="Science-focused initiatives plus community-driven organisations that benefit from chemistry literacy."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {volunteering.map((item) => (
            <article key={item.role} className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm">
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
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>

      <Container>
        <SectionHeading
          eyebrow="Memberships"
          title="Communities that keep me learning"
          description="Extended network participation beyond the laboratory."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {memberships.map((membership) => (
            <article
              key={membership.organization}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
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
                <p className="mt-4 text-xs font-mono text-slate-500">ID: {membership.credentialId}</p>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
