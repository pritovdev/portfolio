import { useState } from "react";
import { X } from "lucide-react";
import styles from "./Contact.module.css";

function Contact() {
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
        <h1>Contact</h1>
        {status === "sent" ? (
          <p>Thanks! Your message has been sent.</p>
        ) : (
          <>
            <p>Have a question or a project? Send me a message!</p>
            <form className={styles.form} action="https://formspree.io/f/mgaypgza" method="POST" onSubmit={handleSubmit}>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required />
              <button type="submit" disabled={status === "sending"}>Send Message</button>
            </form>
            {status === "error" && (
              <div className={styles.notice} role="alert">
                <p>Your message was not sent. Please try again later.</p>
                <button
                  type="button"
                  className={styles.close}
                  aria-label="Close"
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