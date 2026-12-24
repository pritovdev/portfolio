import ProjectCard from "../components/ProjectCard";
import styles from "./Projects.module.css";

const projects = [
  {
    name: "Portfolio Website",
    summary: "This site: a personal portfolio with the look of a survey map, designed to work on phones and computers, in light and dark mode.",
    points: [
      "Reusable React components, with one route per page",
      "Survey map on the home page drawn with SVG",
      "Contact form that sends messages without leaving the site",
      "Each feature developed in its own Git branch and merged through a pull request",
    ],
    tools: ["React", "JavaScript", "CSS", "React Router", "Vite", "Git & GitHub"],
    href: "https://github.com/pritovdev/portfolio",
    action: "View the code on GitHub",
  },
];

function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <div className={styles.projects}>
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
