import styles from "./Timeline.module.css";

function Timeline({ items }) {
  return (
    <div className={styles.timeline}>
      {items.map((item) => (
        <article key={item.place} className={styles.job}>
          <h2>{item.title}</h2>
          <p className={styles.place}>{item.place} ({item.dates})</p>
          <ul>
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

export default Timeline