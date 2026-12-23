import Timeline from "../components/Timeline";
import styles from "./Education.module.css";

const degrees = [
  {
    title: "Specialization in Database Development",
    place: "Universidad Jorge Tadeo Lozano",
    dates: "August 2024",
    points: [
      "Learned data architecture, database design and development, and database administration to improve performance",
      "Developed a data warehouse project using Oracle services, with reports and dashboards in tools such as Tableau",
      "Created a database as my final project to help small businesses, mainly restaurants, manage billing, orders and inventory",
    ],
  },
  {
    title: "Civil Engineering",
    place: "Universidad Católica de Colombia",
    dates: "April 2022",
    points: [
      "Learned methods and procedures for designing structures by analyzing loads, terrain and the variables that affect them",
      "Gained project management knowledge through the postgraduate program “Project Management and Leadership”, taken as my graduation option",
    ],
  },
]

const languages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "C1 (TOEFL iBT)" },
  { name: "French", level: "B2 (TEF Canada)" },
]

const courses = ["Python", "JavaScript", "HTML", "CSS"]

function Education() {
  return (
    <section className="page">
      <h1>Education</h1>
      <Timeline items={degrees} />

      <div className={styles.extras}>
        <section className={styles.box}>
          <h2>Languages</h2>
          <ul className={styles.languages}>
            {languages.map((language) => (
              <li key={language.name}>
                <strong>{language.name}</strong> – {language.level}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.box}>
          <h2>Courses</h2>
          <p>More than 20 courses completed on Platzi, including:</p>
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