
import { notFound } from "next/navigation";

import { designs } from "@/data/designs";
import DesignContent from "../../components/designs/DesignContent";

import styles from "./design.module.css";

type DesignPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return designs.map((design) => ({
    slug: design.slug,
  }));
}

export default async function DesignPage({
  params,
}: DesignPageProps) {
  const { slug } = await params;

  const design = designs.find(
    (item) => item.slug === slug
  );

  if (!design) {
    notFound();
  }

  return (
    <main className={styles.productPage}>
      <article className={styles.product}>

        <header className={styles.productHeader}>
          <h1>{design.name}</h1>

          {design.description && (
            <p>{design.description}</p>
          )}
        </header>

        <DesignContent blocks={design.blocks} />

      </article>
    </main>
  );
}
