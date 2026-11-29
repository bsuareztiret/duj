
import { notFound } from "next/navigation";

import { products } from "@/data/products";
import ProductContent from "../../components/products/ProductContent";

import styles from "./product.module.css";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <main className={styles.productPage}>
      <article className={styles.product}>

        <header className={styles.productHeader}>
          <h1>{product.name}</h1>

          {product.description && (
            <p>{product.description}</p>
          )}
        </header>

        <ProductContent blocks={product.blocks} />

      </article>
    </main>
  );
}
