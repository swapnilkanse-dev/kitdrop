import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span>Kit</span><em>Drop</em>
          </div>
          <p className={styles.tagline}>Authentic Football Jerseys</p>
        </div>

        <div className={styles.links}>
          <Link href="/" className={styles.link}>Shop</Link>
          <Link href="/about" className={styles.link}>About</Link>
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >WhatsApp</a>
        </div>

        <p className={styles.copy}>© {new Date().getFullYear()} KitDrop. All rights reserved.</p>
      </div>
    </footer>
  );
}
