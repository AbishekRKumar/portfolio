import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { ContactForm } from "@/components/contact-form";
import { contactInfo, memberships } from "@/data/content";

export default function ContactPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Contact"
          title="Collaborate on research, outreach, or mentorship"
          description="Whether you’re organising a workshop, looking for a collaborator, or need chemistry expertise, feel free to reach out."
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6 text-sm text-slate-600">
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Direct contact</h3>
              <ul className="mt-4 space-y-3">
                <li>
                  <span className="font-semibold text-slate-900">Email:</span>{" "}
                  <Link href={`mailto:${contactInfo.email}`} className="text-slate-900 underline">
                    {contactInfo.email}
                  </Link>
                </li>
                <li>
                  <span className="font-semibold text-slate-900">Phone:</span> {contactInfo.phone}
                </li>
                <li>
                  <span className="font-semibold text-slate-900">LinkedIn:</span>{" "}
                  <Link href={contactInfo.linkedin} className="text-slate-900 underline">
                    Profile
                  </Link>
                </li>
                <li>
                  <span className="font-semibold text-slate-900">ResearchGate:</span>{" "}
                  <Link href={contactInfo.researchgate} className="text-slate-900 underline">
                    Profile
                  </Link>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Currently involved with</h3>
              <ul className="mt-4 space-y-2">
                {memberships.slice(0, 4).map((membership) => (
                  <li key={membership.organization} className="flex gap-2 text-sm text-slate-600">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>
                      {membership.organization} — <span className="text-slate-900">{membership.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ContactForm />
        </div>
      </Container>
    </div>
  );
}
