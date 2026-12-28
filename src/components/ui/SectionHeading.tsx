interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'dark',
  align = 'left',
  headingId,
}: SectionHeadingProps) {
  return (
    <header className={`td-section-head td-section-head--${theme} td-section-head--${align}`}>
      <p className="td-eyebrow">
        <span className="td-eyebrow__dot" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 id={headingId} className="td-section-title">
        {title}
      </h2>
      {description && <p className="td-section-desc">{description}</p>}
    </header>
  );
}
