import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

import { SpotlightCard } from "@/components/spotlight-card";
import { Tag } from "@/components/ui/tag";
import { UTM_PARAMS } from "@/config/site";
import { addQueryParams } from "@/utils/url";

import type { Project } from "../../types/projects";

export function ProjectItem({ project }: { project: Project }) {
  const previewSrc =
    project.image || "/images/backgrounds/HYSe6DuaYAA0ECT.jpeg";

  return (
    <SpotlightCard className="h-full">
      <a
        href={addQueryParams(project.link, UTM_PARAMS)}
        target="_blank"
        rel="noopener"
        data-cursor="VIEW ↗"
        className="group/project flex h-full flex-col gap-3 p-3"
      >
        {/* Interface preview image */}
        <div className="relative aspect-16/10 overflow-hidden rounded-lg border border-white/10 bg-zinc-900 select-none">
          <Image
            src={previewSrc}
            alt={`${project.title} interface preview`}
            width={1200}
            height={750}
            quality={95}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-500 group-hover/project:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-white/10 ring-inset" />
          <span className="absolute top-2 right-2 flex size-7 items-center justify-center rounded-full border border-white/15 bg-black/60 text-zinc-200 backdrop-blur-md transition-transform duration-300 group-hover/project:scale-110 group-hover/project:text-white">
            <ArrowUpRightIcon className="size-3.5" />
          </span>
        </div>

        {/* Title, short description & tags */}
        <div className="flex flex-1 flex-col justify-between gap-3 px-1 pb-1">
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-heading text-lg leading-snug font-semibold text-foreground decoration-ring underline-offset-4 group-hover/project:underline">
                {project.title}
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                {project.time}
              </span>
            </div>

            {project.description && (
              <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {project.description}
              </p>
            )}
          </div>

          {project.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.skills.map((skill, index) => (
                <Tag key={index} className="text-[11px]">
                  {skill}
                </Tag>
              ))}
            </div>
          )}
        </div>
      </a>
    </SpotlightCard>
  );
}
