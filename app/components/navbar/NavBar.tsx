
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { assetPath } from "@/lib/assetsPath";
import { designs } from "@/data/designs";
import styles from "./navbar.module.css";

export default function NavBar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  // Ouverture automatique si on est sur une page produit.
  // const isDesignsActive = pathname.startsWith("/products");
  // const isNotProducts = pathname !=("/about");
  const isDesignsActive = pathname === "/" || pathname.startsWith("/designs");

  const [designsOpen] = useState<boolean | null>(null);

  const [mobileDesignsOpen] =
    useState<boolean | null>(null);

  const isDesktopDesignsOpen =
    designsOpen ?? isDesignsActive;
    // designsOpen ?? isNotProducts;

  const isMobileDesignsOpen =
    mobileDesignsOpen ?? isDesignsActive;
    // mobileDesignsOpen ?? isNotProducts;

  const [horizontalLine] = useState({
    startY: 45,
    endY: 35,
  });

  useEffect(() => {
  }, []);

  /*
   * Bloque le scroll lorsque le menu mobile est ouvert.
   */
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /*
   * Synchronise les sous-menus avec la page actuelle.
   */

  const closeMenu = () => {
    setMenuOpen(false);
  };

  /*
   * Détermine le produit actuellement consulté.
   */
  const isDesignActive = (slug: string) => {
    return pathname === `/designs/${slug}/`;
  };

  /*
   * Détermine si About est actif.
   */
  const isAboutActive = pathname.startsWith("/about");
  const isContactActive = pathname.startsWith("/contact");

  return (
    <nav className={styles.navbar}>
      {/* =================================
          LOGO
      ================================== */}

      <Link
        href="/"
        className={styles.logo}
        onClick={closeMenu}
      >
        <Image
          src={assetPath("/images/logo_main_ss.png")}
          alt="DED"
          width={820}
          height={428}
          priority
        />
      </Link>

      {/* =================================
          DESKTOP GRAPHICS
      ================================== */}

      <div
        className={styles.desktopGraphics}
        aria-hidden="true"
      >
        <svg
          className={styles.horizontalLine}
          viewBox="0 0 300 80"
          preserveAspectRatio="none"
        >
          <line
            x1="20"
            y1={horizontalLine.startY}
            x2="275"
            y2={horizontalLine.endY}
          />
        </svg>

        <svg
          className={styles.verticalLine}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <line
            x1="72"
            y1="0"
            x2="86"
            y2="100"
          />
        </svg>
      </div>

      {/* =================================
          DESKTOP MENU
      ================================== */}

      <div className={styles.desktopMenu}>
        <div className={styles.products}>

          <div className={styles.productsHeader}>
            <Link
              href="/designs"
              className={`${styles.mainLink} ${
                isDesignsActive
                ? styles.activeLink
                : ""

              }`}
            >
              DESIGNS
            </Link>

          </div>

          {isDesktopDesignsOpen && (
            <div className={styles.subMenu}>
              {designs.map((design) => (
                <Link
                  key={design.slug}
                  href={`/designs/${design.slug}`}
                  className={
                    isDesignActive(design.slug)
                      ? styles.activeSubLink
                      : ""
                  }
                >
                  {design.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/about"
          className={`${styles.mainLink} ${
            isAboutActive
              ? styles.activeLink
              : ""
          }`}
        >
          ABOUT
        </Link>
        <Link
          href="/contact"
          className={`${styles.mainLink} ${
            isContactActive
              ? styles.activeLink
              : ""
          }`}
        >
          CONTACT
        </Link>
      </div>

      {/* =================================
          MOBILE BUTTON
      ================================== */}

      <button
        type="button"
        className={`${styles.menuButton} ${
          menuOpen
            ? styles.menuButtonOpen
            : ""
        }`}
        onClick={() =>
          setMenuOpen((current) => !current)
        }
        aria-label={
          menuOpen
            ? "Fermer le menu"
            : "Ouvrir le menu"
        }
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      {/* =================================
          MOBILE MENU
      ================================== */}

      <div
        className={`${styles.mobileMenu} ${
          menuOpen
            ? styles.mobileMenuOpen
            : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className={styles.mobileMenuInner}>
          <div className={styles.mobileProducts}>
            <div className={styles.mobileProductsHeader}>
              <Link
                href="/designs"
                className={`${styles.mobileMainLink} ${
                  isDesignsActive
                  ? styles.mobileActiveLink
                  : ""
                }`}
                onClick={closeMenu}
              >
                DESIGNS
              </Link>
            </div>

            {isMobileDesignsOpen && (
              <div className={styles.mobileSubMenu}>
                {designs.map((design) => (
                  <Link
                    key={design.slug}
                    href={`/designs/${design.slug}`}
                    className={
                      isDesignActive(design.slug)
                        ? styles.mobileActiveSubLink
                        : ""
                    }
                    onClick={closeMenu}
                  >
                    {design.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`${styles.mobileMainLink} ${
              isAboutActive
                ? styles.mobileActiveLink
                : ""
            }`}
            onClick={closeMenu}
          >
            ABOUT
          </Link>

          <Link
            href="/contact"
            className={`${styles.mobileMainLink} ${
              isContactActive
                ? styles.mobileActiveLink
                : ""
            }`}
            onClick={closeMenu}
          >
            CONTACT
          </Link>
        </div>
      </div>
    </nav>
  );
}
