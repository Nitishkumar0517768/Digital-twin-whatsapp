import React from "react";
import { cn } from "@/lib/utils";

interface LogoIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export function LogoIcon({ size = 32, className, ...props }: LogoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Outer circle with primary blue border (#1c69d4) */}
      <circle
        cx="50"
        cy="50"
        r="44"
        stroke="#1c69d4"
        strokeWidth="6"
        fill="none"
      />
      {/* Capital letter D, perfectly styled and visually centered */}
      <path
        d="M 35 28 H 47 C 59.15 28 69 37.85 69 50 C 69 62.15 59.15 72 47 72 H 35 V 28 Z"
        fill="#1c69d4"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <path
        d="M 45 38 H 47 C 53.63 38 59 43.37 59 50 C 59 56.63 53.63 62 47 62 H 45 V 38 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  iconSize?: number;
  showSubtitle?: boolean;
}

export function Logo({ iconSize = 32, showSubtitle = true, className, ...props }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2 min-w-0", className)} {...props}>
      <LogoIcon size={iconSize} className="shrink-0" />
      <div className="flex items-center gap-1 min-w-0">
        <span className="font-bold text-[#262626] uppercase tracking-wider text-[11px] whitespace-nowrap shrink-0">
          Digital Twin
        </span>
        {showSubtitle && (
          <>
            <span className="text-[#d4d4d4] font-light text-[11px] shrink-0">|</span>
            <span className="font-light text-[#6b6b6b] text-[10px] tracking-tight whitespace-nowrap shrink-0">
              Autopilot Autonomy
            </span>
          </>
        )}
      </div>
    </div>
  );
}
