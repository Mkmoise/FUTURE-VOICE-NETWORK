
import Link from "next/link";
import styles from "./ChristmasNavigation.module.css";

const links = [
  { label: "Home", href: "/christmas" },
  { label: "Programmes", href: "/programmes" },
  { label: "About", href: "/about" },
  { label: "Get Involved", href: "/get-involved" },
  { label: "Contact", href: "/contact" },
];

export default function ChristmasNavigation() {
  return (
    <nav className={styles.navigation} aria-label="Christmas navigation">
      <Link href="/christmas" className={styles.brand}>
        <span className={styles.brandMark}>FVN</span>
        <span className={styles.brandName}>Future Voice Network</span>
      </Link>

      <div className={styles.links}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.link}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
