
import Link from "next/link";
import Image from "next/image";

import { products } from "@/data/products";
import styles from "./products.module.css";

export default function ProductsPage() {
  return (
    <main className={styles.productsPage}>
      <div className={styles.productsGrid}>
        {products.map((product) => {

          return (
            <Link
              href={`/products/${product.slug}`}
              className={styles.productCard}
              key={product.slug}
            >
              <div className={styles.productImage}>
                <Image
                  src={product.image}
                  alt={product.description}
                  loading="eager"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.productInfo}>
                <h2>{product.name}</h2>

                {product.description && (
                  <p>{product.description}</p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
