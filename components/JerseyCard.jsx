import Link from 'next/link';
import Badge from './Badge';
import styles from './JerseyCard.module.css';

export default function JerseyCard({ jersey }) {
  const hasDiscount = jersey.discountPercent > 0;

  return (
    <Link href={`/jersey/${jersey.id}`} className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrap}>
        {jersey.imageUrl ? (
          <img
            src={jersey.imageUrl}
            alt={`${jersey.team} ${jersey.name}`}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={`${styles.imagePlaceholder} skeleton`} />
        )}

        {/* Overlay badges */}
        {hasDiscount && (
          <div className={styles.discountBadge}>-{jersey.discountPercent}%</div>
        )}
        {!jersey.inStock && (
          <div className={styles.soldOutOverlay}>
            <span className={styles.soldOutText}>Sold Out</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className={styles.info}>
        <div className={styles.topRow}>
          <div className={styles.teamName}>{jersey.team}</div>
          {jersey.badge && jersey.inStock && <Badge text={jersey.badge} />}
        </div>

        <h3 className={styles.name}>{jersey.name}</h3>
        <p className={styles.meta}>{jersey.edition} Edition · {jersey.year}</p>

        {/* Sizes */}
        <div className={styles.sizes}>
          {jersey.sizes.map(s => (
            <span key={s} className={styles.sizeChip}>{s}</span>
          ))}
        </div>

        {/* Price */}
        <div className={styles.priceRow}>
          <span className={styles.price}>₹{jersey.price.toLocaleString('en-IN')}</span>
          {hasDiscount && (
            <span className={styles.originalPrice}>₹{jersey.originalPrice.toLocaleString('en-IN')}</span>
          )}
          {hasDiscount && (
            <span className={styles.savings}>{jersey.discountPercent}% off</span>
          )}
        </div>
      </div>
    </Link>
  );
}
