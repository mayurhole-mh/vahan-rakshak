interface SectionTitleProps {
  label?: string;
  title: string;
  description?: string;
  light?: boolean;
}

export function SectionTitle({
  label,
  title,
  description,
  light = false,
}: SectionTitleProps) {
  return (
    <div className="text-center mb-8 sm:mb-12 lg:mb-16 px-2">
      {label && (
        <p
          className={`text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3 ${
            light ? "text-[#FBBF24]" : "text-[#059669]"
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold font-[family-name:var(--font-poppins-family)] leading-tight ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-sm sm:text-base lg:text-xl mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed ${
            light ? "text-emerald-100/80" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}