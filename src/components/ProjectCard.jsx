import { ExternalLink } from "lucide-react";
import { useText } from "../locales/useText";
import styles from "./ProjectCard.module.css";

function ProjectCard({ project }) {
  const text = useText().projects;

  return (
    <article className={styles.card}>
      <h2>
        <a className={styles.link} href={project.href} target="_blank" rel="noreferrer">
          {project.name}
        </a>
      </h2>
      <p>{project.summary}</p>

      <h3>{text.howItWasBuilt}</h3>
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
