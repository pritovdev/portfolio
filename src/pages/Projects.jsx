import ProjectCard from "../components/ProjectCard";
import { useText } from "../locales/useText";
import styles from "./Projects.module.css";

function Projects() {
  const text = useText().projects;

  return (
    <section className="page">
      <h1>{text.title}</h1>
      <div className={styles.projects}>
        {text.items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects
