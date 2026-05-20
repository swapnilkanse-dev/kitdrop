import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ShopSection from '../../components/ShopSection';
import jerseys from '../../data/jerseys.json';
import styles from './page.module.css';

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER;

export default function HomePage() {
  const teams = [...new Set(jerseys.map(j => j.team))].sort();

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <div className={styles.heroPill}>
              <span className={styles.heroDot} />
              Free delivery on orders above ₹2000
            </div>
            <h1 className={styles.heroHeading}>
              The World's<br /><em>Best Kits,</em><br />Delivered.
            </h1>
            <p className={styles.heroSub}>
              Shop authentic football jerseys from clubs across Europe, South America & India.
              Quality checked. Order via WhatsApp — fast and personal.
            </p>
            <div className={styles.heroCtas}>
              <a href="#shop" className={styles.ctaPrimary}>Shop All Kits →</a>
              <a
                href={`https://wa.me/${WA_NUMBER}?text=Hi! I want to enquire about jerseys on KitDrop.`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaSecondary}
              >Ask on WhatsApp</a>
            </div>
          </div>

          <div className={styles.heroImages}>
            {jerseys.slice(0, 3).map((j, i) => (
              <div key={j.id} className={`${styles.heroImgCard} ${i === 1 ? styles.heroImgTall : ''}`} style={{ animationDelay: `${i * 0.12}s` }}>
                {j.imageUrl ? (
                  <img src={j.imageUrl} alt={j.name} className={styles.heroImg} />
                ) : (
                  <div className={`${styles.heroImgPlaceholder} skeleton`} />
                )}
                <div className={styles.heroImgLabel}>
                  <span className={styles.heroImgTeam}>{j.team}</span>
                  <span className={styles.heroImgPrice}>₹{j.price.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className={styles.trustBar}>
        <div className={styles.trustInner}>
          {[
            ['✓', 'Authentic jerseys', 'Quality checked before dispatch'],
            ['🚚', 'Fast shipping', 'Delivered to your doorstep'],
            ['💬', 'WhatsApp support', 'Personal order confirmation'],
            ['↩', 'Easy returns', 'Hassle-free return policy'],
          ].map(([icon, h, s]) => (
            <div key={h} className={styles.trustItem}>
              <span className={styles.trustIcon}>{icon}</span>
              <div>
                <p className={styles.trustHead}>{h}</p>
                <p className={styles.trustSub}>{s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shop section (client — handles filters) */}
      <div id="shop">
        <ShopSection jerseys={jerseys} teams={teams} />
      </div>

      <Footer />
    </>
  );
}
