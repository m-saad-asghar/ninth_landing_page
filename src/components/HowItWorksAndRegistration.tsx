"use client";

import { Fragment, useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  BooksStackIcon,
  ChartGrowthIcon,
  CheckIcon,
  ChevronDownIcon,
  CoinsStackIcon,
  GraduationCapIcon,
  LockIcon,
  MedalRibbonIcon,
  MonitorIcon,
  OpenBookIcon,
  PaperPlaneIcon,
  PlayLaptopIcon,
  SmartphoneIcon,
  UserIcon,
  UserPlusIcon,
  WhatsAppIcon,
} from "./Icons";
import { SectionHeading } from "./SectionHeading";

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Create your free account",
    description: "Register on The Students Times.",
    icon: UserPlusIcon,
  },
  {
    step: 2,
    title: "Choose your class and subject",
    description: "Find the learning material you need.",
    icon: BooksStackIcon,
  },
  {
    step: 3,
    title: "Explore free demo resources",
    description: "Experience the LMS before subscribing.",
    icon: PlayLaptopIcon,
  },
  {
    step: 4,
    title: "Practice and improve",
    description: "Attempt questions and online tests.",
    icon: ChartGrowthIcon,
  },
] as const;

const TRUST_POINTS = [
  {
    label: "Board-Focused Content",
    icon: MedalRibbonIcon,
    color: "text-[#673AB7] bg-[#F3E8FF]",
  },
  {
    label: "Easy to Use LMS",
    icon: MonitorIcon,
    color: "text-[#5E35B1] bg-[#F3E8FF]",
  },
  {
    label: "Mobile Friendly",
    icon: SmartphoneIcon,
    color: "text-[#059669] bg-[#ECFDF5]",
  },
  {
    label: "Affordable Access",
    icon: CoinsStackIcon,
    color: "text-[#92400E] bg-[#FEF3C7]",
  },
] as const;

const CLASS_OPTIONS = [
  "Class 9",
  "Class 9 (Science - Biology)",
  "Class 9 (Computer Science)",
] as const;

const SUBJECT_OPTIONS = [
  "All Subjects (Complete Bundle)",
  "Physics",
  "Chemistry",
  "Biology",
  "Mathematics",
  "Computer Science",
  "English",
  "Urdu",
  "Islamiat",
] as const;

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

interface QuerySubmissionResult {
  referenceNumber: string;
  name: string;
  whatsapp: string;
  studentClass: string;
  subject: string;
  query: string;
  source: string;
}

function createUniqueReferenceNumber(): string {
  const timePart = Date.now().toString(36).toUpperCase();
  const randomPart =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase()
      : Math.random().toString(36).slice(2, 8).toUpperCase();
  return `TST-9-${timePart}-${randomPart}`;
}

export function HowItWorksAndRegistration() {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [studentClass, setStudentClass] = useState<string>("Class 9");
  const [subject, setSubject] = useState<string>("");
  const [query, setQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<QuerySubmissionResult | null>(null);

  function resetForm() {
    setName("");
    setWhatsapp("");
    setStudentClass("Class 9");
    setSubject("");
    setQuery("");
    setErrorMsg(null);
    setSubmitted(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = name.trim();
    const cleanedPhone = whatsapp.replace(/[\s-]/g, "");
    const trimmedQuery = query.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your student name.");
      return;
    }

    if (!/^(\+92|0)?3\d{9}$/.test(cleanedPhone)) {
      setErrorMsg("Please enter a valid WhatsApp number (e.g. 03XX XXXXXXX).");
      return;
    }

    if (!subject) {
      setErrorMsg("Please select an interested subject.");
      return;
    }

    if (!trimmedQuery) {
      setErrorMsg("Please enter your question or query.");
      return;
    }

    const referenceNumber = createUniqueReferenceNumber();

    setIsSubmitting(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/submit_landing_page_form`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            referenceNumber,
            name: trimmedName,
            whatsapp: whatsapp.trim(),
            studentClass,
            subject,
            query: trimmedQuery,
            source: "Ninth Landing page",
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        setErrorMsg(
          data?.error ||
            data?.detail ||
            data?.message ||
            "Unable to submit your query right now."
        );
        return;
      }

      setSubmitted(
        data?.submission ?? {
          referenceNumber: data?.referenceNumber ?? referenceNumber,
          name: trimmedName,
          whatsapp: whatsapp.trim(),
          studentClass,
          subject,
          query: trimmedQuery,
          source: "Ninth Landing page",
        }
      );
      setName("");
      setWhatsapp("");
      setStudentClass("Class 9");
      setSubject("");
      setQuery("");
    } catch {
      setErrorMsg("Network error. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: How It Works + Why Students Trust Us */}
          <div className="lg:col-span-7">
            <SectionHeading title="How It Works" size="lg" />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:flex xl:items-stretch xl:gap-2">
              {HOW_IT_WORKS_STEPS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Fragment key={item.step}>
                    <article className="relative flex flex-1 flex-col items-center rounded-xl border border-[#E2E8F0] bg-[#FAFAFC] px-3.5 pb-4 pt-7 text-center shadow-sm transition-shadow hover:border-[#D1C4E9] hover:shadow-md">
                      {/* Gold Step Number Pill */}
                      <span className="absolute -top-3.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#FFBF00] font-heading text-xs font-bold text-[#261259] shadow-sm ring-2 ring-white">
                        {item.step}
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#673AB7] shadow-xs ring-1 ring-[#D1C4E9]/60">
                        <Icon className="h-5 w-5" />
                      </div>

                      <h3 className="mt-3 font-heading text-sm font-semibold leading-snug text-[#333333]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                        {item.description}
                      </p>
                    </article>

                    {index < HOW_IT_WORKS_STEPS.length - 1 && (
                      <div
                        className="hidden items-center justify-center text-[#673AB7]/60 xl:flex"
                        aria-hidden="true"
                      >
                        <ArrowRightIcon className="h-4 w-4 shrink-0" />
                      </div>
                    )}
                  </Fragment>
                );
              })}
            </div>

            {/* Trust Strip */}
            <div className="mt-11">
              <SectionHeading title="Why Students Trust Us" size="md" />

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {TRUST_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.label}
                      className="flex flex-col items-center rounded-xl border border-[#E2E8F0] bg-[#FAFAFC] p-4 text-center"
                    >
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-full ${point.color}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="mt-2.5 font-heading text-xs font-semibold leading-snug text-[#333333] sm:text-sm">
                        {point.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Student Contact & Query Form */}
          <div id="contact-query" className="scroll-mt-20 lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-b from-[#673AB7] to-[#5E35B1] p-6 text-white shadow-xl ring-1 ring-[#D1C4E9]/40 sm:p-7">
              <div className="text-center">
                <span className="inline-block rounded-full bg-[#FFD600] px-4 py-1 font-heading text-xs font-extrabold uppercase tracking-wider text-[#1F2937]">
                  CONTACT &amp; QUERY
                </span>
                <h2 className="mt-3.5 font-heading text-2xl font-bold leading-tight text-white">
                  Have a Class 9 Question?
                  <br />
                  Ask Us Today!
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-purple-100 sm:text-sm">
                  Send us your question about subjects, scenario-based
                  practice, or how our LMS works.
                </p>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#A7F3D0]/30 bg-[#047857]/35 p-5 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#059669] text-white">
                    <CheckIcon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-white">
                    Query Submitted!
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-purple-50 sm:text-sm">
                    Thank you,{" "}
                    <span className="font-semibold text-[#FFBF00]">
                      {submitted.name}
                    </span>
                    . We received your query regarding{" "}
                    <span className="font-semibold">{submitted.subject}</span> (
                    {submitted.studentClass}) and will reply on WhatsApp{" "}
                    <span className="font-semibold">{submitted.whatsapp}</span>.
                  </p>
                  <p className="mt-2 text-[11px] font-mono text-purple-200">
                    Reference: {submitted.referenceNumber}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Ask Another Question
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-3.5"
                  noValidate
                >
                  {/* Student Name */}
                  <div className="relative">
                    <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                    <input
                      type="text"
                      name="name"
                      aria-label="Student Name"
                      placeholder="Student Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full rounded-lg bg-white py-3 pl-10 pr-3.5 text-sm font-medium text-[#333333] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFBF00]"
                    />
                  </div>

                  {/* WhatsApp Number */}
                  <div className="relative">
                    <WhatsAppIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="whatsapp"
                      aria-label="WhatsApp Number"
                      placeholder="WhatsApp Number (03XX XXXXXXX)"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      required
                      className="w-full rounded-lg bg-white py-3 pl-10 pr-3.5 text-sm font-medium text-[#333333] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFBF00]"
                    />
                  </div>

                  {/* Class Dropdown */}
                  <div className="relative">
                    <GraduationCapIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                    <select
                      name="studentClass"
                      aria-label="Select Class"
                      value={studentClass}
                      onChange={(e) => setStudentClass(e.target.value)}
                      className="w-full appearance-none rounded-lg bg-white py-3 pl-10 pr-9 text-sm font-medium text-[#333333] focus:outline-none focus:ring-2 focus:ring-[#FFBF00]"
                    >
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                  </div>

                  {/* Interested Subject Dropdown */}
                  <div className="relative">
                    <OpenBookIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                    <select
                      name="subject"
                      aria-label="Interested Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      required
                      className={`w-full appearance-none rounded-lg bg-white py-3 pl-10 pr-9 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#FFBF00] ${
                        subject ? "text-[#333333]" : "text-slate-500"
                      }`}
                    >
                      <option value="" disabled>
                        Interested Subject
                      </option>
                      {SUBJECT_OPTIONS.map((subj) => (
                        <option key={subj} value={subj}>
                          {subj}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
                  </div>

                  {/* Student Query / Question */}
                  <div>
                    <textarea
                      name="query"
                      aria-label="Your Question or Query"
                      placeholder="Write your question or query here..."
                      rows={3}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      required
                      className="w-full resize-none rounded-lg bg-white px-3.5 py-2.5 text-sm font-medium text-[#333333] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FFBF00]"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg bg-[#DC2626] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FFD600] px-5 py-3.5 font-heading text-base font-extrabold text-[#1F2937] shadow-md transition-all hover:bg-[#FFC400] focus:outline-none focus:ring-2 focus:ring-[#FFD600] focus:ring-offset-2 focus:ring-offset-[#5E35B1] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <PaperPlaneIcon className="h-4 w-4" />
                    <span>{isSubmitting ? "Sending..." : "Send My Query"}</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-purple-200">
                    <LockIcon className="h-3.5 w-3.5 shrink-0 text-purple-300" />
                    <span>
                      Your details will only be used to answer your student
                      query.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
