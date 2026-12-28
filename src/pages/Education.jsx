import Timeline from "../components/Timeline";
import { useText } from "../locales/useText";
import styles from "./Education.module.css";

const courses = ["Python", "JavaScript", "HTML", "CSS"]

function Education() {
  const text = useText().education;

  return (
    <section className="page">
      <h1>{text.title}</h1>
      <Timeline items={text.degrees} />

      <div className={styles.extras}>
        <section className={styles.box}>
          <h2>{text.languagesTitle}</h2>
          <ul className={styles.languages}>
            {text.languages.map((language) => (
              <li key={language.name}>
                <strong>{language.name}</strong> – {language.level}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.box}>
          <h2>{text.coursesTitle}</h2>
          <p>{text.coursesIntro}</p>
          <ul className={styles.courses}>
            {courses.map((course) => (
              <li key={course}>{course}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}

export default Education