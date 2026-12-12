import ProjectCaseStudy from "@/components/projects/project-case-study";
import { projectCaseStudies } from "@/data/project-case-studies";
import { projects } from "@/data/projects";

export default function StockManagementPage() {
  const project = projects.find(
    (item) => item.slug === "stock-management",
  );
  const caseStudy = projectCaseStudies["stock-management"];

  if (!project) return null;

  return (
    <ProjectCaseStudy project={project} caseStudy={caseStudy} />
  );
}