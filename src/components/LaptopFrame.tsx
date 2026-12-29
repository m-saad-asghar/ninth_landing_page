import type { ReactNode } from "react";
import { CheckIcon } from "./Icons";

interface LaptopFrameProps {
  caption: string;
  children: ReactNode;
}

export function LaptopFrame({ caption, children }: LaptopFrameProps) {
  return (
    <div className="flex flex-col items-center">
      {/* Laptop Screen Lid */}
      <div className="w-full max-w-[400px] rounded-t-xl border-[5px] border-[#2C2541] bg-[#161026] p-[3px] shadow-xl">
        {/* Webcam dot */}
        <div className="mb-1 flex justify-center">
          <span className="h-1 w-1 rounded-full bg-slate-500" />
        </div>
        {/* Display Viewport */}
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-white text-left">
          {children}
        </div>
      </div>

      {/* Metallic Laptop Base */}
      <div className="relative h-2.5 w-[106%] max-w-[424px] rounded-b-xl bg-gradient-to-b from-[#CBD5E1] via-[#E2E8F0] to-[#94A3B8] shadow-md">
        <div className="mx-auto h-1 w-14 rounded-b-md bg-slate-400/70" />
      </div>

      {/* Caption */}
      <div className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#333333] sm:text-base">
        <CheckIcon className="h-4 w-4 text-[#059669]" />
        <span>{caption}</span>
      </div>
    </div>
  );
}
