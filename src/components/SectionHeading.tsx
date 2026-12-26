interface SectionHeadingProps {
  index: string;
  title: string;
}

export default function SectionHeading({ index, title }: SectionHeadingProps) {
  return (
    <div className="flex items-baseline gap-4 border-b border-[var(--border)] pb-4 mb-10">
      <span className="text-xs font-mono text-[var(--accent)] tracking-widest">
        {index}
      </span>
      <h2 className="font-serif text-3xl md:text-5xl text-[var(--fg)]">
        {title}
      </h2>
    </div>
  );
}