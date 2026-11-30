
import Link from "next/link";
import Image from "next/image";

import { assetPath } from "@/lib/assetsPath";
import { designs } from "@/data/designs";
import styles from "./designs.module.css";

export default function ProductsPage() {
  return (
    <main className={styles.productsPage}>
      <div className={styles.productsGrid}>
        {designs.map((design) => {

          return (
            <Link
              href={`/designs/${design.slug}`}
              className={styles.productCard}
              key={design.slug}
            >
              <div className={styles.productImage}>
                <Image
                  src={assetPath(design.image)}
                  alt={design.description}
                  loading="eager"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.productInfo}>
                <h2>{design.name}</h2>

                {design.description && (
                  <p>{design.description}</p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
