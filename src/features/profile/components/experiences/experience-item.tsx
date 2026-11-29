import Image from "next/image";
import React from "react";

import type { Experience } from "../../types/experiences";
import { ExperiencePositionItem } from "./experience-position-item";

export function ExperienceItem({ experience }: { experience: Experience }) {
  return (
    <div className="screen-line-after -mx-2 space-y-4 rounded-lg px-2 py-4">
      <div className="flex items-center gap-3">
        <span className="flex size-6 shrink-0 items-center justify-center">
          {experience.companyLogo ? (
            <Image
              src={experience.companyLogo}
              alt={experience.company}
              width={24}
              height={24}
              quality={100}
              className="rounded-full"
              unoptimized
            />
          ) : (
            <span className="flex size-2 rounded-full bg-zinc-300 dark:bg-zinc-600" />
          )}
        </span>

        <h3 className="font-heading text-lg leading-snug font-medium">
          {experience.company}
        </h3>

        {experience.current && (
          <span className="relative flex items-center justify-center">
            <span className="absolute inline-flex size-3 animate-ping rounded-full bg-info opacity-50"></span>
            <span className="relative inline-flex size-2 rounded-full bg-info"></span>
          </span>
        )}
      </div>

      <div
        className={
          experience.positions.length > 1
            ? "relative space-y-4 before:absolute before:top-6 before:bottom-2 before:left-3 before:w-px before:bg-border"
            : "relative space-y-4"
        }
      >
        {experience.positions.map((position, index) => {
          return <ExperiencePositionItem key={index} position={position} />;
        })}
      </div>
    </div>
  );
}
