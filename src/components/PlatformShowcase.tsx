"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AtomIcon,
  CheckIcon,
  FlaskIcon,
  LeafIcon,
  SigmaIcon,
} from "./Icons";
import { LaptopFrame } from "./LaptopFrame";
import { SectionHeading } from "./SectionHeading";

const DASHBOARD_NAV = [
  "Dashboard",
  "My Subjects",
  "Tests",
  "Results",
  "Profile",
] as const;

const SUBJECT_TILES = [
  {
    name: "Physics",
    color: "bg-[#673AB7]",
    icon: AtomIcon,
  },
  {
    name: "Chemistry",
    color: "bg-[#DC2626]",
    icon: FlaskIcon,
  },
  {
    name: "Biology",
    color: "bg-[#059669]",
    icon: LeafIcon,
  },
  {
    name: "Mathematics",
    color: "bg-[#5E35B1]",
    icon: SigmaIcon,
  },
] as const;

interface McqItem {
  number: number;
  prompt: string;
  options: { label: string; text: string }[];
  correctIndex: number;
}

const SAMPLE_MCQS: McqItem[] = [
  {
    number: 4,
    prompt: "Which of the following is a base quantity?",
    options: [
      { label: "A", text: "velocity" },
      { label: "B", text: "force" },
      { label: "C", text: "mass" },
      { label: "D", text: "work" },
    ],
    correctIndex: 2,
  },
  {
    number: 5,
    prompt: "The SI unit of force is:",
    options: [
      { label: "A", text: "dyne" },
      { label: "B", text: "newton" },
      { label: "C", text: "joule" },
      { label: "D", text: "pascal" },
    ],
    correctIndex: 1,
  },
  {
    number: 6,
    prompt: "One nanometer is equal to:",
    options: [
      { label: "A", text: "10⁻⁶ m" },
      { label: "B", text: "10⁻⁹ m" },
      { label: "C", text: "10⁻¹² m" },
      { label: "D", text: "10⁻³ m" },
    ],
    correctIndex: 1,
  },
];

export function PlatformShowcase() {
  const [activeNav, setActiveNav] = useState<string>("Dashboard");
  const [activeSubject, setActiveSubject] = useState<string>("Physics");
  const [questionIdx, setQuestionIdx] = useState<number>(1);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({
    1: 1,
  });

  const currentQuestion = SAMPLE_MCQS[questionIdx];
  const selectedOption = selectedAnswers[questionIdx];

  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const percentage = 85;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <section className="border-y border-[#D1C4E9]/70 bg-[#F3E8FF]/65 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Explore Your Learning Platform" />

        <div className="mt-9 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
          {/* Laptop 1: Student Dashboard */}
          <LaptopFrame caption="Student Dashboard">
            <div className="flex h-full flex-col bg-[#F5F5F5] text-[10px]">
              {/* Top App Bar */}
              <div className="flex items-center justify-between bg-[#5E35B1] px-2.5 py-1.5 text-white">
                <div className="flex items-center gap-1.5">
                  <Image
                    src="/images/tst-logo.png"
                    alt="TST"
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 rounded-[3px] ring-1 ring-white/30"
                  />
                  <span className="text-[8px] font-bold tracking-wider">
                    THE STUDENTS TIMES
                  </span>
                </div>
                <span className="text-[7px] font-medium text-purple-100">
                  Class 9 LMS
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 overflow-hidden">
                {/* Sidebar */}
                <aside className="w-[29%] bg-[#3B1E7A] p-1.5 text-purple-100">
                  <ul className="space-y-1">
                    {DASHBOARD_NAV.map((item) => {
                      const isActive = activeNav === item;
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => setActiveNav(item)}
                            className={`w-full cursor-pointer rounded px-1.5 py-1 text-left text-[8px] font-medium transition-colors ${
                              isActive
                                ? "bg-white/20 font-semibold text-white"
                                : "hover:bg-white/10"
                            }`}
                          >
                            {item}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </aside>

                {/* Main Panel */}
                <div className="flex-1 p-2.5">
                  <div className="text-[11px] font-bold text-[#333333]">
                    Welcome, Student!
                  </div>
                  <div className="text-[8px] font-semibold text-[#666666]">
                    Class 9 - FBISE • {activeNav}
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {SUBJECT_TILES.map((subject) => {
                      const Icon = subject.icon;
                      const isSelected = activeSubject === subject.name;
                      return (
                        <button
                          key={subject.name}
                          type="button"
                          onClick={() => setActiveSubject(subject.name)}
                          className={`flex cursor-pointer items-center gap-1.5 rounded-md p-2 text-white shadow-sm transition-transform hover:scale-[1.02] ${
                            subject.color
                          } ${isSelected ? "ring-2 ring-[#FFBF00]" : ""}`}
                        >
                          <Icon className="h-4 w-4 shrink-0 text-white/95" />
                          <span className="truncate text-[9px] font-bold">
                            {subject.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </LaptopFrame>

          {/* Laptop 2: MCQ Practice & Tests */}
          <LaptopFrame caption="MCQ Practice & Tests">
            <div className="flex h-full flex-col bg-white text-[10px]">
              {/* Top App Bar */}
              <div className="flex items-center justify-between bg-[#5E35B1] px-2.5 py-1.5 text-white">
                <span className="truncate text-[8px] font-bold">
                  Physics - Unit 1: Physical Quantities
                </span>
                <span className="shrink-0 text-[7px] font-semibold text-[#FFBF00]">
                  Question {currentQuestion.number} of 20
                </span>
              </div>

              {/* Question Body */}
              <div className="flex flex-1 flex-col justify-between p-2.5">
                <div>
                  <p className="text-[10px] font-bold text-[#333333]">
                    {currentQuestion.prompt}
                  </p>

                  <div className="mt-1.5 space-y-1">
                    {currentQuestion.options.map((opt, idx) => {
                      const isPicked = selectedOption === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const showGreen = isPicked && isCorrect;
                      const showRed = isPicked && !isCorrect;

                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [questionIdx]: idx,
                            }))
                          }
                          className={`flex w-full cursor-pointer items-center justify-between rounded border px-2 py-1 text-left text-[9px] transition-colors ${
                            showGreen
                              ? "border-[#059669] bg-[#ECFDF5] font-bold text-[#047857]"
                              : showRed
                                ? "border-rose-400 bg-rose-50 font-semibold text-rose-900"
                                : "border-[#E2E8F0] bg-white text-[#333333] hover:bg-[#F5F5F5]"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <span
                              className={`inline-block h-2.5 w-2.5 rounded-full border ${
                                showGreen
                                  ? "border-[#059669] bg-[#059669]"
                                  : showRed
                                    ? "border-rose-500 bg-rose-500"
                                    : "border-slate-300"
                              }`}
                            />
                            <span>
                              {opt.label}. {opt.text}
                            </span>
                          </span>
                          {showGreen && (
                            <CheckIcon className="h-3 w-3 text-[#059669]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="mt-1.5 flex items-center justify-between">
                  <button
                    type="button"
                    disabled={questionIdx === 0}
                    onClick={() => setQuestionIdx((i) => Math.max(0, i - 1))}
                    className="cursor-pointer rounded border border-[#E2E8F0] bg-[#F5F5F5] px-2.5 py-0.5 text-[8px] font-semibold text-[#333333] transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={questionIdx === SAMPLE_MCQS.length - 1}
                    onClick={() =>
                      setQuestionIdx((i) =>
                        Math.min(SAMPLE_MCQS.length - 1, i + 1)
                      )
                    }
                    className="cursor-pointer rounded bg-[#673AB7] px-2.5 py-0.5 text-[8px] font-semibold text-white transition-colors hover:bg-[#5E35B1] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </LaptopFrame>

          {/* Laptop 3: Instant Results & Progress */}
          <LaptopFrame caption="Instant Results & Progress">
            <div className="flex h-full flex-col bg-white p-3">
              <div className="text-center font-heading text-xs font-bold text-[#333333]">
                Test Result
              </div>

              <div className="mt-2 flex flex-1 items-center justify-center gap-4 px-2">
                {/* Circular Score Ring */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 88 88">
                    <circle
                      cx="44"
                      cy="44"
                      r={radius}
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="9"
                    />
                    <circle
                      cx="44"
                      cy="44"
                      r={radius}
                      fill="none"
                      stroke="#059669"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <span className="absolute font-heading text-lg font-bold text-[#333333]">
                    {percentage}%
                  </span>
                </div>

                {/* Stats Table */}
                <dl className="w-full max-w-[130px] space-y-1.5 text-[10px]">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-0.5">
                    <dt className="font-medium text-[#666666]">Score:</dt>
                    <dd className="font-bold text-[#333333]">17 / 20</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-0.5">
                    <dt className="font-medium text-[#666666]">Correct:</dt>
                    <dd className="font-bold text-[#059669]">17</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-0.5">
                    <dt className="font-medium text-[#666666]">Incorrect:</dt>
                    <dd className="font-bold text-rose-600">3</dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-medium text-[#666666]">Time:</dt>
                    <dd className="font-bold text-[#333333]">18:24</dd>
                  </div>
                </dl>
              </div>
            </div>
          </LaptopFrame>
        </div>
      </div>
    </section>
  );
}
