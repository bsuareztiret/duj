import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <main className={styles.aboutPage}>
      <article className={styles.aboutContent}>
        <p>
          This is currently a one person operation out of a
          bedroom in Schaerbeek Belgium.
        </p>

        <p>
          Interests in musical interfaces because music has
          always played an important role in my life.
        </p>

        <p>
          To create new uses in an inexpensive way, I like
          the idea of associating mundane objects and off
          the shelf components with little to no
          transformation. I see 3D printing as a noble and
          capable tool to combine said objects.
        </p>

        <p>
          Future projects could shift to other fields of
          industrial design.
        </p>

        <p className={styles.signature}>
          Charles
        </p>
      </article>
    </main>
  );
}
