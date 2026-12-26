import ButtonLink from "../components/ButtonLink";
import styles from "./About.module.css";

const facts = [
  {value: "7", label: "Years working in GIS"},
  {value: "2", label: "Degrees: Engineering and Databases"},
  {value: "3", label: "Languages: Spanish, English, French"},
  {value: "ArcGIS", label: "Online, Pro and Python"}
];

function About() {
  return (
    <section className={styles.about}>
      <div>
        <h1>About Me</h1>
        <p>I'm a civil engineer who works in GIS. Since 2022 I've been a GIS Analyst at Audubon Companies Colombia. My work there covers pipeline integrity analysis, gas dispersion modeling and liquid spill modeling, and I publish the results in ArcGIS Online for engineering teams.</p>
        <p>Before that, I spent two and a half years at Esri Colombia as a Support Engineer, helping organizations implement ArcGIS and make the most of its capabilities. In 2024, I completed a specialization in database development, which gave me a deeper understanding of how data is organized and why it matters just as much as how a map is presented.</p>
        <div className={styles.links}>
          <ButtonLink to="/experience">See my experience</ButtonLink>
          <ButtonLink href="/sebastian-prieto-cv.pdf" secondary>Download CV</ButtonLink>
          <ButtonLink href="https://www.linkedin.com/in/sebasti%C3%A1n-prieto-tovar-1b9596206/" secondary>LinkedIn</ButtonLink>
        </div>
      </div>
      <div className={styles.facts}>
        {facts.map((fact) => (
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