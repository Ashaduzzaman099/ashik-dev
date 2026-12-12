import ProjectCaseStudy from "@/components/projects/project-case-study";
import { projectCaseStudies } from "@/data/project-case-studies";
import { projects } from "@/data/projects";

export default function InvoiceGeneratorPage() {
  const project = projects.find(
    (item) => item.slug === "invoice-generator",
  );
  const caseStudy = projectCaseStudies["invoice-generator"];

  if (!project) return null;

  return (
    <ProjectCaseStudy project={project} caseStudy={caseStudy} />
  );
}