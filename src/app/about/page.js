import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import styles from './page.module.css';

export const metadata = {
  title: 'About — KitDrop',
  description: 'Learn about KitDrop and our mission to deliver authentic football jerseys.',
};

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER;

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Our Story</p>
          <h1 className={styles.heading}>
            Football Jerseys,<br /><em>Delivered with Care.</em>
          </h1>

          <div className={styles.body}>
            <p>We're a small team of football obsessives who believe every fan deserves to wear their club's colours — no matter where they are in India.</p>
            <p>KitDrop sources authentic jerseys from clubs across La Liga, Premier League, Serie A, Ligue 1, ISL and beyond. Every kit is quality-checked before it reaches you.</p>
            <p>We keep it personal — order directly on WhatsApp, get a human confirmation, and have your jersey shipped to your door.</p>
          </div>

          <div className={styles.stats}>
            {[
              ['200+', 'Clubs stocked'],
              ['5,000+', 'Orders delivered'],
              ['4.9 ★', 'Customer rating'],
            ].map(([num, label]) => (
              <div key={num} className={styles.stat}>
                <p className={styles.statNum}>{num}</p>
                <p className={styles.statLabel}>{label}</p>
              </div>
            ))}
          </div>

          <div className={styles.contact}>
            <h2 className={styles.contactTitle}>Get in touch</h2>
            <p className={styles.contactSub}>Custom orders, wholesale inquiries, or just a question about sizing — we're on WhatsApp.</p>
            <a
              href={`https://wa.me/${WA_NUMBER}?text=Hi! I have a question about KitDrop.`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCta}
            >Chat on WhatsApp</a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
