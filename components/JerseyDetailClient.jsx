'use client';
import { useState } from 'react';
import Link from 'next/link';
import Badge from './Badge';
import styles from './JerseyDetailClient.module.css';

function buildWAUrl(jersey, size) {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER;
  const msg = [
    `Hi! I'd like to order from KitDrop 🛒`,
    ``,
    `🏷 *${jersey.name}*`,
    `⚽ Team: ${jersey.team}`,
    `📋 Edition: ${jersey.edition} · ${jersey.year}`,
    `👕 Size: ${size}`,
    `💰 Price: ₹${jersey.price.toLocaleString('en-IN')}${jersey.discountPercent > 0 ? ` (${jersey.discountPercent}% off — was ₹${jersey.originalPrice.toLocaleString('en-IN')})` : ''}`,
    ``,
    `Please confirm availability. Thank you!`,
  ].join('\n');
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
}

export default function JerseyDetailClient({ jersey }) {
  const [size, setSize] = useState(jersey.sizes[0] || '');
  const hasDiscount = jersey.discountPercent > 0;

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb}>
          <Link href="/" className={styles.breadLink}>Shop</Link>
          <span className={styles.breadSep}>›</span>
          <span className={styles.breadCurrent}>{jersey.team}</span>
          <span className={styles.breadSep}>›</span>
          <span className={styles.breadCurrent}>{jersey.name}</span>
        </nav>

        <div className={styles.grid}>
          {/* Image */}
          <div className={styles.imageCol}>
            <div className={styles.imageWrap}>
              {jersey.imageUrl ? (
                <img src={jersey.imageUrl} alt={jersey.name} className={styles.image} />
              ) : (
                <div className={`${styles.imagePlaceholder} skeleton`} />
              )}
              {hasDiscount && (
                <div className={styles.discountTag}>-{jersey.discountPercent}%</div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className={styles.infoCol}>
            {/* Badges */}
            <div className={styles.badgeRow}>
              {jersey.badge && jersey.inStock && <Badge text={jersey.badge} />}
              {!jersey.inStock && <Badge text="Out of Stock" />}
              {jersey.inStock && <span className={styles.inStockPill}>✓ In Stock</span>}
            </div>

            <p className={styles.teamLabel}>{jersey.team}</p>
            <h1 className={styles.name}>{jersey.name}</h1>
            <p className={styles.meta}>{jersey.edition} Edition · {jersey.year}</p>

            {/* Price */}
            <div className={styles.priceBox}>
              <div className={styles.priceRow}>
                <span className={styles.price}>₹{jersey.price.toLocaleString('en-IN')}</span>
                {hasDiscount && (
                  <span className={styles.originalPrice}>₹{jersey.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>
              {hasDiscount && (
                <div className={styles.savingsRow}>
                  <span className={styles.savingsBadge}>{jersey.discountPercent}% off</span>
                  <span className={styles.savingsText}>You save ₹{(jersey.originalPrice - jersey.price).toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>

            {/* Specs grid */}
            <div className={styles.specs}>
              {[
                ['Team', jersey.team],
                ['Edition', jersey.edition],
                ['Season', jersey.year],
                ['Availability', jersey.inStock ? 'In Stock ✓' : 'Sold Out'],
              ].map(([k, v]) => (
                <div key={k} className={styles.specItem}>
                  <span className={styles.specKey}>{k}</span>
                  <span className={`${styles.specVal} ${k === 'Availability' && jersey.inStock ? styles.specGreen : ''}`}>{v}</span>
                </div>
              ))}
            </div>

            {/* Size picker */}
            <div className={styles.sizeSection}>
              <p className={styles.sizeLabel}>
                Select Size
                {size && <span className={styles.sizeSelected}> — {size}</span>}
              </p>
              <div className={styles.sizeGrid}>
                {jersey.sizes.map(s => (
                  <button
                    key={s}
                    className={`${styles.sizeBtn} ${size === s ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSize(s)}
                  >{s}</button>
                ))}
              </div>
            </div>

            {/* CTA */}
            {jersey.inStock ? (
              <a
                href={buildWAUrl(jersey, size)}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.waCta}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.522 5.836L.057 23.492a.75.75 0 0 0 .918.943l5.84-1.53A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.713 9.713 0 0 1-4.94-1.345l-.354-.21-3.668.962.977-3.565-.23-.368A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                </svg>
                Order on WhatsApp
              </a>
            ) : (
              <button className={styles.ctaDisabled} disabled>Sold Out — Notify via WhatsApp</button>
            )}
            <p className={styles.ctaNote}>
              {jersey.inStock
                ? 'You\'ll be redirected to WhatsApp with your order details pre-filled.'
                : 'This item is currently out of stock.'}
            </p>

            {/* Description */}
            <div className={styles.description}>
              <h3 className={styles.descTitle}>About this kit</h3>
              <p className={styles.descText}>{jersey.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
