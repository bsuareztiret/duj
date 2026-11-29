
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} DED design</span>

      <a href="mailto:bsuarez-p@proton.me">
        Website by BENY
      </a>
    </footer>
  );
}
