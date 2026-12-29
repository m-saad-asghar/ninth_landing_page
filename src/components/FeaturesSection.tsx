import {
  CalculatorIcon,
  DocumentIcon,
  LayersIcon,
  OpenBookIcon,
  PlayLaptopIcon,
  TargetMcqIcon,
} from "./Icons";
import { SectionHeading } from "./SectionHeading";

const FEATURES = [
  {
    title: "Chapter-wise MCQs",
    description: "Practice every chapter.",
    icon: TargetMcqIcon,
    accent: "bg-[#F3E8FF] text-[#673AB7]",
  },
  {
    title: "Solved Exercises",
    description: "Short and long questions.",
    icon: OpenBookIcon,
    accent: "bg-[#F3E8FF] text-[#5E35B1]",
  },
  {
    title: "SLO-Based Questions",
    description: "Prepare according to curriculum.",
    icon: LayersIcon,
    accent: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    title: "Online Tests",
    description: "Test your understanding.",
    icon: PlayLaptopIcon,
    accent: "bg-[#FFFBEB] text-[#FFA000]",
  },
  {
    title: "Past Papers",
    description: "Prepare with board papers.",
    icon: DocumentIcon,
    accent: "bg-[#F3E8FF] text-[#673AB7]",
  },
  {
    title: "Numericals",
    description: "Practice problem solving.",
    icon: CalculatorIcon,
    accent: "bg-[#ECFDF5] text-[#047857]",
  },
] as const;

export function FeaturesSection() {
  return (
    <section className="bg-[#F5F5F5] py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Everything You Need to Prepare"
          subtitle="Starting with high-priority scenario-based questions, plus all your exam resources in one place."
        />

        {/* Primary Highlight: Scenario-Based Questions First */}
        <article className="mt-8 rounded-2xl border-2 border-[#673AB7]/25 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[#673AB7] text-white shadow-sm">
                <LayersIcon className="h-7 w-7" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FFD600] px-3 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-[#1F2937]">
                    Core Strength
                  </span>
                  <span className="text-xs font-semibold text-[#673AB7]">
                    FBISE Class 9 Exam Focus
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-[#333333] sm:text-xl">
                  Scenario-Based Questions
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#666666]">
                  Real-life application and conceptual scenario-based questions
                  crafted for FBISE Class 9 — helping students think critically
                  and score top marks on modern board assessments.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 md:shrink-0">
              <span className="rounded-lg bg-[#F3E8FF] px-3 py-1.5 text-xs font-semibold text-[#673AB7]">
                Application-Driven
              </span>
              <span className="rounded-lg bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#059669]">
                Board-Pattern Ready
              </span>
            </div>
          </div>
        </article>

        {/* Remaining 6 Core Features */}
        <div className="mt-5 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="group flex flex-col items-center rounded-xl border border-[#E2E8F0] bg-white p-4 text-center shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D1C4E9] hover:shadow-md"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${feature.accent} transition-transform duration-200 group-hover:scale-105`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-3 font-heading text-sm font-semibold leading-snug text-[#333333] sm:text-[15px]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
