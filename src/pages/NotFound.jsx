import ButtonLink from "../components/ButtonLink";
import { useText } from "../locales/useText";

function NotFound() {
  const text = useText().notFound;

  return (
    <section className="page">
      <h1>{text.title}</h1>
      <ButtonLink to="/">{text.button}</ButtonLink>
    </section>
  )
}

export default NotFound