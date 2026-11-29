
import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contact}>
      <div className={styles.content}>
        <h1>Get in touch.</h1>

        <p className={styles.intro}>
          For questions, collaborations or just to say hello.
        </p>

        <div className={styles.contactDetails}>
          <div className={styles.contactItem}>
            <span>EMAIL</span>
            <a href="mailto:DED.designs@pm.me">
              DED.designs@pm.me
            </a>
          </div>

          <div className={styles.contactItem}>
            <span>INSTAGRAM</span>
            <a
              href="https://www.instagram.com/ded_deez?lqvp=Y2hnenZjeDlnaHFs"
              target="_blank"
              rel="noopener noreferrer"
            >
              @ded_deez
            </a>
          </div>
        </div>

        <p className={styles.location}>
          Schaerbeek, Belgium
        </p>
      </div>
    </main>
  );
}
