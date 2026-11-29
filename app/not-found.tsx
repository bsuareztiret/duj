// import Image from "next/image";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div className={styles.content}>
        {/*<Image
          src="/images/logo_d.jpeg"
          alt="D"
          width={1131}
          height={1600}
          className={styles.logo}
        />*/}

        <h1 className={styles.errorCode}>404</h1>

        <p className={styles.description}>Nothing here.</p>
        <p className={styles.description}>
          {`The page you are looking for doesn't exist
          or has been moved.`}
        </p>

        {/*<Link href="/" className={styles.homeLink}>
          Back to homepage <span>↗</span>
        </Link>*/}
      </div>
    </main>
  );
}
