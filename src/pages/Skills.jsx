import { useText } from "../locales/useText";
import styles from "./Skills.module.css";

function Skills() {
  const text = useText().skills;

  return (
    <section className={styles.skills}>
      <h1>{text.title}</h1>
      <div className={styles.groups}>
        {text.groups.map((group) => (
          <article key={group.name} className={styles.group}>
            <h2>{group.name}</h2>
            <ul className={styles.tags}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills