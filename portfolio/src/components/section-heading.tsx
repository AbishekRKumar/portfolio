type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: Props) {
  const alignment = align === "center" ? "text-center mx-auto" : "";
  const descriptionWidth = align === "center" ? "mx-auto max-w-2xl" : "max-w-3xl";

  return (
    <div className={`space-y-3 ${alignment}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-600">
          {eyebrow}
        </p>
      )}
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        {description && (
          <p className={`text-base text-slate-600 ${descriptionWidth}`}>
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
