import Link from "next/link";
import {
  BrandLogo,
  GraduationCapIcon,
  MonitorIcon,
  OpenBookIcon,
} from "./Icons";

export function Navbar() {
  return (
    <>
      {/* Top White Brand Bar matching thestudentstimes.com */}
      <div className="border-b border-[#eeeeee] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="#" className="focus:outline-none">
            <BrandLogo
              variant="light"
              subtitle="SMARTER LEARNING. BETTER RESULTS."
            />
          </Link>

          <div className="hidden items-center gap-4 text-xs font-semibold text-[#666666] sm:flex sm:text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3E8FF] px-3 py-1 text-[#673AB7]">
              FBISE Class 9 Portal
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Primary Purple AppBar matching thestudentstimes.com */}
      <header className="sticky top-0 z-40 border-t border-black/5 bg-[#673AB7] text-white shadow-sm">
        <div className="mx-auto flex min-h-[48px] max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
          <nav
            aria-label="Platform highlights"
            className="flex flex-wrap items-center gap-3 text-xs font-semibold text-white/95 sm:gap-5 sm:text-sm"
          >
            <div className="flex items-center gap-1.5">
              <OpenBookIcon className="h-4 w-4 text-[#FFD600]" />
              <span>FBISE</span>
            </div>
            <span className="h-4 w-px bg-white/25" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <GraduationCapIcon className="h-4 w-4 text-[#FFD600]" />
              <span>Class 9</span>
            </div>
            <span className="h-4 w-px bg-white/25" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <MonitorIcon className="h-4 w-4 text-[#FFD600]" />
              <span>Online Learning</span>
            </div>
          </nav>

          <a
            href="https://thestudentstimes.com/free-demo?source=ninth-lp"
            className="inline-flex cursor-pointer items-center rounded-lg bg-[#FFD600] px-3.5 py-1.5 text-xs font-extrabold text-[#1F2937] transition-colors hover:bg-[#FFC400] sm:text-sm"
          >
            Free Demo
          </a>
        </div>
      </header>
    </>
  );
}
