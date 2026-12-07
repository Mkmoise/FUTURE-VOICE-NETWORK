import Link from "next/link";
import styles from "./ChristmasReturnBanner.module.css";

export default function ChristmasReturnBanner() {
  return (
    <div className={styles.banner}>
      <Link href="/" className={styles.link}>
        <span className={styles.message}>
          <span className={styles.star}>✦</span>
          Return to our Christmas Welcoming.
        </span>

        <span className={styles.arrow}>
          View <span>→</span>
        </span>
      </Link>
    </div>
  );
}
