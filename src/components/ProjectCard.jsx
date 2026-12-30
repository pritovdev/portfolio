import { ExternalLink, ArrowRight } from "lucide-react";
import { useText } from "../locales/useText";
import styles from "./ProjectCard.module.css";
import { Link } from "react-router-dom";
import { useLocalPath } from "../locales/useText";

function ProjectCard({ project }) {
  const text = useText().projects;
  const localPath = useLocalPath();

  return (
    <article className={styles.card}>
      <h2>
        {project.to ? (
          <Link className={styles.link} to={localPath(project.to)}>{project.name}</Link>
        ) : (
          <a className={styles.link} href={project.href} target="_blank" rel="noreferrer">
            {project.name}
          </a>
        )}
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
      
      {project.to ? (
        <p className={styles.action}>
          {project.action} <ArrowRight size={18} aria-hidden="true" />
        </p>

      ) : (
        <p className={styles.action}>
          {project.action} <ExternalLink size={18} aria-hidden="true" />
        </p>
      )}
    </article>
  )
}

export default ProjectCard
