import { StaggerGrid } from "@/components/stagger-grid";

import { PROJECTS } from "../../data/projects";
import { Panel, PanelHeader, PanelTitle } from "../panel";
import { ProjectItem } from "./project-item";

export function Projects() {
  return (
    <Panel id="projects">
      <PanelHeader className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <PanelTitle>Projects</PanelTitle>
          <span className="font-mono text-xs text-muted-foreground">
            ({PROJECTS.length})
          </span>
        </div>
      </PanelHeader>

      <div className="p-4">
        <StaggerGrid>
          {PROJECTS.map((item) => (
            <ProjectItem key={item.id} project={item} />
          ))}
        </StaggerGrid>
      </div>
    </Panel>
  );
}
