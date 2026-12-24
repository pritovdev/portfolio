import styles from "./Contact.module.css";

function Contact() {
  return (
    <section className="page">
      <h1>Contact</h1>
      <p>Have a question or a project? Send me a message!</p>
      <form className={styles.form} action="https://formspree.io/f/mgaypgza" method="POST">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="6" required />
        <button type="submit">Send Message</button>
      </form>
    </section>
  )
}

export default Contact