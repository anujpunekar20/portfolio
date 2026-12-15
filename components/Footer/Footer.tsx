import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Anuj Punekar</span>
      <span className={styles.available}>● available from 15 Feb 2027</span>
    </footer>
  );
}
