import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { publications } from "@/data/content";

export default function PublicationsPage() {
  return (
    <div className="space-y-4 pb-12">
      <Container className="pt-12">
        <SectionHeading
          eyebrow="Publications & articles"
          title="Science communication highlights"
          description="Selected writing that translates chemistry, public health, and creativity for broader audiences."
        />
        <div className="mt-8 grid gap-6">
          {publications.map((publication) => (
            <article
              key={publication.title}
              className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{publication.title}</h3>
                  <p className="text-sm text-slate-500">
                    {publication.outlet} · {publication.year}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">{publication.summary}</p>
              {publication.link && (
                <Link
                  href={publication.link}
                  target="_blank"
                  className="mt-4 inline-flex text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4"
                >
                  Read article
                </Link>
              )}
            </article>
          ))}
        </div>
      </Container>
    </div>
  );
}
