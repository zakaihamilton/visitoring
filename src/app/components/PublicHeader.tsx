import Link from "next/link";
import { ProductSwitcher } from "panel-frame-ui";
import { SUITE_PRODUCTS, SUITE_PRODUCT_LINKS_DISABLED } from "@/lib/suite-products";
import { BrandIcon } from "./BrandIcon";
import styles from "./public-header.module.css";
import { ThemeControl } from "./ThemeControl";

export function PublicHeader({ page }: { page: "welcome" | "developers" }) {
  const secondaryLink =
    page === "welcome"
      ? { href: "/developers", label: "Developers" }
      : { href: "/", label: "Home" };

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand} aria-label="Visitoring home">
        <BrandIcon />
        <span>Visitoring</span>
      </Link>
      <nav className={styles.nav} aria-label="Main navigation">
        <ProductSwitcher
          className="pf-product-switcher-public"
          currentProductId="visitoring"
          disabled={SUITE_PRODUCT_LINKS_DISABLED}
          products={SUITE_PRODUCTS}
        />
        <ThemeControl />
        <Link href={secondaryLink.href} className="button buttonQuiet">
          {secondaryLink.label}
        </Link>
        <Link href="/login" className="button buttonPrimary">
          Sign in <span aria-hidden>↗</span>
        </Link>
      </nav>
    </header>
  );
}
