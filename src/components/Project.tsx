import type { ProjectItem } from "../types";

type ProjectProps = {
  project: ProjectItem;
};

const Project = ({ project }: ProjectProps) => {
  // const [stars, setStars] = useState();

  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="no-underline"
    >
      <div className="flex-auto border border-skin-line p-4 transition-colors hover:border-skin-accent hover:bg-skin-card motion-reduce:transition-none">
        <div className="flex items-center flex-wrap">
          <div className="whitespace-nowrap mr-3 text-lg font-extralight text-skin-base">{project.name}</div>
          <div className="flex space-x-2">
            {project.tech &&
              project.tech.map((icon) => (
                <span className={`${icon} text-lg font-extralight`}></span>
              ))}
          </div>
        </div>
        <div className="text-sm text-skin-base/80">
          {project.desc}
        </div>
      </div>
    </a>
  );
};

export default Project;
