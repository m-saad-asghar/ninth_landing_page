interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  size?: "md" | "lg";
}

export function SectionHeading({
  title,
  subtitle,
  size = "lg",
}: SectionHeadingProps) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-3 sm:gap-5">
        <span className="h-[2px] w-10 rounded-full bg-[#FFBF00] sm:w-20" />
        <h2
          className={`font-heading font-bold tracking-tight text-[#333333] ${
            size === "lg"
              ? "text-2xl sm:text-3xl"
              : "text-xl sm:text-2xl"
          }`}
        >
          {title}
        </h2>
        <span className="h-[2px] w-10 rounded-full bg-[#FFBF00] sm:w-20" />
      </div>
      {subtitle && (
        <p className="mt-2 text-sm font-normal text-[#666666] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
