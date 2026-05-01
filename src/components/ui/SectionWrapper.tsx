interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  ice?: boolean;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  dark = false,
  ice = false,
}: SectionWrapperProps) {
  const bg = dark
    ? "bg-brand-navy"
    : ice
      ? "bg-brand-ice"
      : "bg-brand-white";

  return (
    <section id={id} className={`${bg} py-24 md:py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">{children}</div>
    </section>
  );
}
