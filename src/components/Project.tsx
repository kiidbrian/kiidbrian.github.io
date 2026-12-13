import type { ProjectItem } from "../types";

type ProjectProps = {
  project: ProjectItem;
};

const Project = ({ project }: ProjectProps) => {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-0.5 border-b border-skin-line py-3 no-underline sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
    >
      <span className="shrink-0 text-base font-extralight text-skin-base">
        {project.name}
      </span>
      <span className="text-sm text-skin-base/70 sm:text-right">{project.desc}</span>
    </a>
  );
};

export default Project;
