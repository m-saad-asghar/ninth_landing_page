import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Students Times | FBISE Class 9 Exam Preparation & Online LMS",
  description:
    "Your complete FBISE Class 9 learning platform with chapter-wise MCQs, SLO-based questions, solved exercises, past papers, numericals, and online practice tests.",
  keywords: [
    "FBISE Class 9",
    "The Students Times",
    "Class 9 MCQs",
    "SLO-based questions",
    "FBISE Past Papers",
    "Online Learning Pakistan",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen flex flex-col bg-[#F5F5F5] text-[#333333] font-sans selection:bg-[#FFBF00] selection:text-[#261259]">
        {children}
      </body>
    </html>
  );
}
