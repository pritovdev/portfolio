import styles from "./Skills.module.css";

const skillsData = [
  {
    group: "GIS",
    skills: ["ArcGIS Pro", "ArcGIS Online", "ArcGIS Enterprise", "Survey123", "Dashboards", "Experience Builder"]
  },
  {
    group: "Programming and Data",
    skills: ["Python", "ArcPy", "SQL", "PostgreSQL / PostGIS", "Oracle", "Database design"],
  },
  {
    group: "Modeling and Engineering",
    skills: ["Pipeline integrity", "Gas dispersion", "Liquid spill modeling", "Terrain analysis", "Civil engineering"],
  },
  {
    group: "Web and visualization",
    skills: ["JavaScript", "HTML", "CSS", "Power BI", "Tableau", "React", "Git & GitHub"],
  },
]

function Skills() {
  return (
    <section className={styles.skills}>
      <h1>Skills and Tools</h1>
      <div className={styles.groups}>
        {skillsData.map((skillData) => (
          <article key={skillData.group} className={styles.group}>
            <h2>{skillData.group}</h2>
            <ul className={styles.tags}>
              {skillData.skills.map((skill) => (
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