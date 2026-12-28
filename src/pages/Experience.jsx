import Timeline from "../components/Timeline";
import { useText } from "../locales/useText";

function Experience() {
  const text = useText().experience;

  return (
    <section className="page">
      <h1>{text.title}</h1>
      <Timeline items={text.jobs} />
    </section>
  )
}

export default Experience