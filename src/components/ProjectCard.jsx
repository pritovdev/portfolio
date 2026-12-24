import { ExternalLink } from "lucide-react";
import styles from "./ProjectCard.module.css";

function ProjectCard({ project }) {
  return (
    <article className={styles.card}>
      <h2>
        <a className={styles.link} href={project.href} target="_blank" rel="noreferrer">
          {project.name}
        </a>
      </h2>
      <p>{project.summary}</p>

      <h3>How it was built</h3>
      <ul className={styles.points}>
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <ul className={styles.tags}>
        {project.tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      <p className={styles.action}>
        {project.action} <ExternalLink size={18} aria-hidden="true" />
      </p>
    </article>
  )
}

export default ProjectCard
