type Props = {
  title: string;
  organization: string;
  duration: string;
  summary: string;
  bullets?: string[];
  tags?: string[];
};

export function ExperienceCard({
  title,
  organization,
  duration,
  summary,
  bullets = [],
  tags = [],
}: Props) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-wrap items-baseline justify-between gap-y-1">
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <span className="text-sm font-medium text-slate-500">{duration}</span>
      </div>
      <p className="text-sm font-medium text-slate-600">{organization}</p>
      <p className="mt-3 text-base text-slate-700">{summary}</p>
      {bullets.length > 0 && (
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
