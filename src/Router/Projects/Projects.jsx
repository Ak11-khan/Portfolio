import React from "react";
import projects from "../../data/projects.json";
import { getImageUrl } from "../../imageutils";
import style from "./Projects.module.css";

const Projects = () => {
  return (
    <div id="projects" className={`my-10 ${style.projectsPage}`}>
      <div className={style.projectItem}>
        <h1 className="text-purple-lightPurple lg:text-3xl text-2xl font-semibold ">My Latest <span className="text-white lg:text-3xl text-2xl font-thin">Projects</span></h1>
        <p className="text-white lg:text-lg text-base mt-2 mb-8">
  Here are the projects I built, from Laravel web apps to AI agents in Python. Open the code or try the live demo on each card. You can see all my work on GitHub.
</p>
        <a
          href="https://github.com/Ak11-khan"
          target="_blank"
          rel="noopener noreferrer"
          className={style.githubBtn}
        >
          See All on GitHub
        </a>
      </div>

      <div className={style.projectContainer}>
        {projects.map((project, index) => (
          <div key={index} className={style.projectCard}>
            <div className={style.cardContainer}>
              <div className="flex justify-center w-full h-[220px] mb-2">
                <img
                  className="rounded w-full h-full  object-fill"
                  src={getImageUrl(project.imageSrc)}
                  alt={project.name}
                />
              </div>
              <h3 className={style.cardTitle}>{project.name}</h3>
              <p className="line-clamp-3 overflow-hidden text-[16px]">
                {project.description}
              </p>

              {/* Tags section */}
              <div className="flex flex-wrap justify-center items-center space-x-2 my-4 md:flex-row">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className={`px-2 py-1 text-sm font-semibold rounded ${tag.color}`} // Dynamically apply the tag color
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              <div className="flex justify-center gap-3">
                {project.source_code_link && (
                  <a
                    href={project.source_code_link}
                    className={style.cardButton}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code
                  </a>
                )}
                {project.live_link && (
                  <a
                    href={project.live_link}
                    className={style.cardButton}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
