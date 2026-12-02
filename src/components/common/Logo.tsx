"use client";

import React from "react";
import Image from "next/image";

type LogoVariant = "horizontal" | "stacked" | "icon" | "dark" | "horizontal-dark" | "full";

interface LogoProps {
  className?: string;
  variant?: LogoVariant;
  width?: number;
  height?: number;
}

const VARIANT_CONFIG: Record<
  Exclude<LogoVariant, "horizontal-dark" | "full">,
  {
    src: string;
    alt: string;
    defaultWidth: number;
    defaultHeight: number;
    outerGap: string;
    innerClass: string;
    imageClass: string;
  }
> = {
  icon: {
    src: "/assets/logo/nexora-emblem.png",
    alt: "NexoraTech Icon",
    defaultWidth: 60,
    defaultHeight: 52,
    outerGap: "gap-2",
    innerClass: "relative block w-10 h-10 transition-transform duration-300 group-hover:scale-105",
    imageClass: "w-full h-full object-contain filter drop-shadow-sm",
  },
  dark: {
    src: "/assets/logo/nexora-logo-horizontal-dark.png",
    alt: "NexoraTech - Building Smarter Tomorrow",
    defaultWidth: 230,
    defaultHeight: 52,
    outerGap: "gap-3",
    innerClass: "relative block transition-transform duration-300 group-hover:scale-[1.02]",
    imageClass: "h-10 w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(41,211,232,0.25)] shrink-0",
  },
  stacked: {
    src: "/assets/logo/nexora-logo-tight.png",
    alt: "NexoraTech - Building Smarter Tomorrow",
    defaultWidth: 220,
    defaultHeight: 132,
    outerGap: "gap-3",
    innerClass: "relative block transition-transform duration-300 group-hover:scale-[1.02]",
    imageClass: "h-14 w-auto object-contain shrink-0",
  },
  horizontal: {
    src: "/assets/logo/nexora-logo-horizontal.png",
    alt: "NexoraTech - Building Smarter Tomorrow",
    defaultWidth: 205,
    defaultHeight: 42,
    outerGap: "gap-3",
    innerClass: "relative transition-transform duration-300 group-hover:scale-[1.02] flex items-center",
    imageClass: "h-9 sm:h-10 w-auto object-contain shrink-0",
  },
};

export const Logo: React.FC<LogoProps> = ({
  className = "",
  variant = "horizontal",
  width,
  height,
}) => {
  const resolvedVariant =
    variant === "horizontal-dark"
      ? "dark"
      : variant === "full"
      ? "horizontal"
      : variant;

  const config = VARIANT_CONFIG[resolvedVariant];

  return (
    <span className={`inline-flex items-center ${config.outerGap} shrink-0 group ${className}`}>
      <span className={config.innerClass}>
        <Image
          src={config.src}
          alt={config.alt}
          width={width || config.defaultWidth}
          height={height || config.defaultHeight}
          className={config.imageClass}
          priority
        />
      </span>
    </span>
  );
};

export default Logo;