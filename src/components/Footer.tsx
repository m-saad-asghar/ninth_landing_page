import {
  BrandLogo,
  FacebookIcon,
  GlobeIcon,
  InstagramIcon,
  YouTubeIcon,
} from "./Icons";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#673AB7] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <BrandLogo variant="dark" subtitle="Learn. Practice. Achieve." />

        <div className="flex items-center gap-4 border-white/20 sm:border-x sm:px-8">
          <a
            href="https://thestudentstimes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#FFD600]"
          >
            <GlobeIcon className="h-4 w-4 text-[#FFD600]" />
            <span>www.thestudentstimes.com</span>
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact-query"
            aria-label="The Students Times on Facebook"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#673AB7] transition-transform hover:-translate-y-0.5 hover:bg-[#FFD600] hover:text-[#1F2937]"
          >
            <FacebookIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact-query"
            aria-label="The Students Times on Instagram"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#673AB7] transition-transform hover:-translate-y-0.5 hover:bg-[#FFD600] hover:text-[#1F2937]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href="#contact-query"
            aria-label="The Students Times on YouTube"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#673AB7] transition-transform hover:-translate-y-0.5 hover:bg-[#FFD600] hover:text-[#1F2937]"
          >
            <YouTubeIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
