"use client";

import Image from "next/image";
import { useState } from "react";

import { assetPath } from "@/lib/assetsPath";
import type { DesignBlock, ImageBlock } from "@/data/designTypes";
import styles from "./DesignContent.module.css";

type Props = {
  blocks: DesignBlock[];
};

export default function DesignContent({ blocks }: Props) {
  const [zoomedImage, setZoomedImage] = useState<ImageBlock | null>(null);

  return (
    <>
      <div className={styles.content}>
        {blocks.map((block, index) => {
          switch (block.type) {
            case "text":
              return (
                <div className={styles.textBlock} key={index}>
                  {block.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              );

            case "image":
              if (!block.src?.trim()) return null;

              return (
                <figure className={styles.imageBlock} key={index}>
                  {block.zoom ? (
                    <button
                      type="button"
                      className={styles.zoomButton}
                      onClick={() => setZoomedImage(block)}
                      aria-label={`Zoomer sur ${block.alt}`}
                    >
                      <Image
                        src={assetPath(block.src)}
                        alt={block.alt}
                        loading="eager"
                        fill
                        sizes="(max-width: 768px) 100vw, 850px"
                        className={styles.image}
                      />
                      <span className={styles.zoomHint}>Click to zoom ↗</span>
                    </button>
                  ) : (
                    <div className={styles.imageWrapper}>
                      <Image
                        src={assetPath(block.src)}
                        alt={block.alt}
                        loading="eager"
                        fill
                        sizes="(max-width: 768px) 100vw, 850px"
                        className={styles.image}
                      />
                    </div>
                  )}

                  {block.caption && (
                    <figcaption>{block.caption}</figcaption>
                  )}
                </figure>
              );

            case "youtube":
              return (
                <figure className={styles.videoBlock} key={index}>
                  <div className={styles.videoWrapper}>
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${block.videoId}`}
                      title={block.caption || "YouTube video"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>

                  {block.caption && (
                    <figcaption>{block.caption}</figcaption>
                  )}
                </figure>
              );

            case "highlight":
              return (
                <div className={styles.listBlock} key={index}>
                  <p>{block.text}</p>
                </div>
              );

            case "list":
              return (
                <section className={styles.listBlock} key={index}>
                  {block.title && <h2>{block.title}</h2>}

                  {block.items && (
                    <ul>
                      {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {block.groups?.map((group, groupIndex) => (
                    <div className={styles.listGroup} key={groupIndex}>
                      <h3>{group.title}</h3>
                      <ul>
                        {group.items.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              );

            case "link":
              return (
                <div className={styles.linkBlock} key={index}>
                  <a
                    href={block.url}
                    target={
                      block.url.startsWith("mailto:")
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                  >
                    {block.label} ↗
                  </a>
                </div>
              );

            default:
              return null;
          }
        })}
      </div>

      {zoomedImage && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.alt}
          onClick={() => setZoomedImage(null)}
        >
          <button
            type="button"
            className={styles.closeZoom}
            onClick={() => setZoomedImage(null)}
            aria-label="Close image"
          >
            ×
          </button>

          <div
            className={styles.lightboxImage}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={assetPath(zoomedImage.src)}
              alt={zoomedImage.alt}
              loading="eager"
              fill
              sizes="100vw"
              className={styles.zoomedImage}
            />
          </div>
        </div>
      )}
    </>
  );
}
