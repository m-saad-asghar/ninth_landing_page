import Image from "next/image";
import { ArrowRightIcon } from "./Icons";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#5E35B1] text-white">
      {/* Background Student Image positioned right with purple/dark gradient overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-student.jpg"
          alt="Class 9 FBISE student studying with textbooks and laptop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[78%_center] lg:object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#4527A0] via-[#5E35B1]/90 to-black/15 lg:from-[#4527A0] lg:via-[#5E35B1]/85 lg:via-[46%] lg:to-black/10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#4527A0]/50 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Top-right FREE DEMO tilted ribbon badge with starburst rays */}
      <div className="pointer-events-none absolute right-3 top-4 z-20 sm:right-6 sm:top-6 lg:right-10 lg:top-7">
        <div className="relative">
          <svg
            viewBox="0 0 40 40"
            className="absolute -left-5 -top-4 h-7 w-7 text-[#FFD600]"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="22" y1="6" x2="25" y2="14" />
            <line x1="9" y1="13" x2="17" y2="18" />
            <line x1="5" y1="26" x2="14" y2="25" />
          </svg>
          <div className="-rotate-6 rounded-md bg-gradient-to-br from-[#E11D48] to-[#B91C1C] px-4 py-1.5 text-center shadow-lg ring-2 ring-white/25 sm:px-5 sm:py-2">
            <span className="block font-heading text-xs font-bold uppercase tracking-wider text-white sm:text-sm leading-none">
              FREE
            </span>
            <span className="block font-heading text-sm font-bold uppercase tracking-wider text-white sm:text-base leading-tight">
              DEMO
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <div className="inline-flex items-center rounded-full bg-[#FFD600] px-4 py-1.5 shadow-sm">
            <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#1F2937] sm:text-sm">
              FBISE CLASS 9 EXAM PREPARATION
            </span>
          </div>

          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Prepare Smarter.
            <br />
            Practice Better.
            <br />
            <span className="text-[#FFD600]">Score Higher.</span>
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
            Your complete Class 9 learning platform built around{" "}
            <span className="font-semibold text-[#FFD600]">
              scenario-based questions
            </span>{" "}
            first, alongside chapter-wise MCQs, SLO-based questions, solved
            exercises and online practice tests.
          </p>

          <div className="mt-7 flex flex-col items-start gap-2.5">
            <a
              href="https://thestudentstimes.com/free-demo?source=ninth-lp"
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#FFD600] px-7 py-3.5 font-heading text-base font-extrabold text-[#1F2937] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#FFC400] focus:outline-none focus:ring-2 focus:ring-[#FFD600] focus:ring-offset-2 focus:ring-offset-[#4527A0] sm:text-lg"
            >
              <span>Get Your Free Demo Now</span>
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="text-xs font-medium text-purple-100 sm:text-sm">
              Explore the platform before purchasing a subscription.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
