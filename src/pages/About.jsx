import ButtonLink from "../components/ButtonLink";
import { useText } from "../locales/useText";
import styles from "./About.module.css";


function About() {
  const text = useText().about;

  return (
    <section className={styles.about}>
      <div>
        <h1>{text.title}</h1>
        {text.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className={styles.links}>
          <ButtonLink to="/experience">{text.experienceButton}</ButtonLink>
          <ButtonLink href={text.cvPath} secondary>{text.cvButton}</ButtonLink>
          <ButtonLink href="https://www.linkedin.com/in/sebasti%C3%A1n-prieto-tovar-1b9596206/" secondary>LinkedIn</ButtonLink>
        </div>
      </div>
      <div className={styles.facts}>  
        {text.facts.map((fact) => (
          <div key={fact.value} className={styles.fact}>
            <strong className={styles.value}>{fact.value}</strong>
            <p>{fact.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About