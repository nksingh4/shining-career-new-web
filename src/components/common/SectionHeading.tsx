import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({ title, subtitle, centered = true, light = false }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : "text-left"}`}>
      {subtitle && (
        <span className={`inline-block font-bold uppercase tracking-wider text-sm mb-3 px-3 py-1 rounded-full ${
          light ? "bg-white/10 text-accent" : "bg-primary/5 text-primary"
        }`}>
          {subtitle}
        </span>
      )}
      <h2 className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
        light ? "text-white" : "text-gray-900"
      }`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-20 rounded-full ${centered ? "mx-auto" : ""} ${
        light ? "bg-accent" : "bg-primary"
      }`}></div>
    </div>
  );
}