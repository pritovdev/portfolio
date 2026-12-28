import { useState } from "react";
import { X } from "lucide-react";
import { useText } from "../locales/useText";
import styles from "./Contact.module.css";

function Contact() {
  const text = useText().contact;
  const [status, setStatus] = useState("idle");
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    setStatus("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json"},
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  } 

  return (
    <section className="page">
      <div className={styles.column}>
        <h1>{text.title}</h1>
        {status === "sent" ? (
          <p>{text.sent}</p>
        ) : (
          <>
            <p>{text.intro}</p>
            <form className={styles.form} action="https://formspree.io/f/mgaypgza" method="POST" onSubmit={handleSubmit}>
              <label htmlFor="name">{text.name}</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
              <label htmlFor="email">{text.email}</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
              <label htmlFor="message">{text.message}</label>
              <textarea id="message" name="message" rows="6" required />
              <button type="submit" disabled={status === "sending"}>{text.send}</button>
            </form>
            {status === "error" && (
              <div className={styles.notice} role="alert">
                <p>{text.error}</p>
                <button
                  type="button"
                  className={styles.close}
                  aria-label={text.close}
                  onClick={() => setStatus("idle")}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default Contact