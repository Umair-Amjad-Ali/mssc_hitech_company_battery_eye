"use client";

import { cn } from "@/lib/utils";
import React, { useState, useEffect } from "react";

export type FeatureType = {
  title: string;
  icon: React.ElementType;
  description: React.ReactNode;
};

type FeatureCardProps = React.ComponentProps<"div"> & {
  feature: FeatureType;
};

export function FeatureCard({
  feature,
  className,
  ...props
}: FeatureCardProps) {
  // 1. Initialize state as empty or a static default to match the server perfectly
  const [squares, setSquares] = useState<number[][]>([]);

  // 2. Generate the random pattern only on the client after hydration
  useEffect(() => {
    setSquares(genRandomPattern());
  }, []);

  const Icon = feature.icon;

  return (
    <div
      className={cn(
        "relative overflow-hidden p-6 hover:bg-white/2 transition-colors duration-300",
        className,
      )}
      {...props}
    >
      <div 
        className="pointer-events-none absolute top-0 left-1/2 -mt-2 -ml-20 h-full w-full"
        style={{
          WebkitMaskImage: "linear-gradient(white, transparent)",
          maskImage: "linear-gradient(white, transparent)"
        }}
      >
        <div 
          className="absolute inset-0 bg-linear-to-r from-brand-primary/5 to-brand-primary/1 opacity-100"
          style={{
            WebkitMaskImage: "radial-gradient(farthest-side at top, white, transparent)",
            maskImage: "radial-gradient(farthest-side at top, white, transparent)"
          }}
        >
          <GridPattern
            width={20}
            height={20}
            x="-12"
            y="4"
            squares={squares}
            className="absolute inset-0 h-full w-full fill-brand-primary/5 stroke-brand-primary/25 mix-blend-overlay transition-opacity duration-500"
            // Optional: Fade in the pattern so it doesn't "pop" in suddenly
            style={{ opacity: squares.length ? 1 : 0 }}
          />
        </div>
      </div>
      <Icon
        className="size-6 text-brand-primary/75"
        strokeWidth={1.5}
        aria-hidden
      />
      <h3 className="mt-8 text-sm md:text-base font-bold text-slate-200">
        {feature.title}
      </h3>
      <div className="relative z-20 mt-2 text-xs font-light text-slate-400">
        {feature.description}
      </div>
    </div>
  );
}

function GridPattern({
  width,
  height,
  x,
  y,
  squares,
  ...props
}: React.ComponentProps<"svg"> & {
  width: number;
  height: number;
  x: string;
  y: string;
  squares?: number[][];
}) {
  const patternId = React.useId();

  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        strokeWidth={0}
        fill={`url(#${patternId})`}
      />
      {squares && squares.length > 0 && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sqX, sqY], index) => (
            <rect
              strokeWidth="0"
              key={index}
              width={width + 1}
              height={height + 1}
              x={sqX * width}
              y={sqY * height}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}

function genRandomPattern(length?: number): number[][] {
  length = length ?? 5;
  return Array.from({ length }, () => [
    Math.floor(Math.random() * 4) + 7,
    Math.floor(Math.random() * 6) + 1,
  ]);
}
