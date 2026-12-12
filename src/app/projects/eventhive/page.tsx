import ProjectCaseStudy from "@/components/projects/project-case-study";
import { projectCaseStudies } from "@/data/project-case-studies";
import { projects } from "@/data/projects";

export default function EventHivePage() {
  const project = projects.find((item) => item.slug === "eventhive");
  const caseStudy = projectCaseStudies.eventhive;

  if (!project) return null;

  return (
    <ProjectCaseStudy project={project} caseStudy={caseStudy} />
  );
}