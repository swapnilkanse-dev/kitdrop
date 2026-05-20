'use client';
import styles from './FilterBar.module.css';

const ALL_SIZES = ['All', 'S', 'M', 'L', 'XL', 'XXL'];

export default function FilterBar({ teams, filters, setFilters, count }) {
  const allTeams = ['All', ...teams];

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        {/* Search */}
        <div className={styles.searchWrap}>
          <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            className={styles.searchInput}
            placeholder="Search jerseys…"
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
          />
          {filters.search && (
            <button className={styles.clearBtn} onClick={() => setFilters(f => ({ ...f, search: '' }))}>✕</button>
          )}
        </div>

        <div className={styles.divider} />

        {/* Teams */}
        <div className={styles.group}>
          <span className={styles.groupLabel}>Team</span>
          <div className={styles.chips}>
            {allTeams.map(t => (
              <button
                key={t}
                className={`${styles.chip} ${filters.team === t ? styles.chipActive : ''}`}
                onClick={() => setFilters(f => ({ ...f, team: t }))}
              >{t}</button>
            ))}
          </div>
        </div>

        <div className={styles.divider} />

        {/* Sizes */}
        <div className={styles.group}>
          <span className={styles.groupLabel}>Size</span>
          <div className={styles.chips}>
            {ALL_SIZES.map(s => (
              <button
                key={s}
                className={`${styles.chip} ${styles.chipSquare} ${filters.size === s ? styles.chipActive : ''}`}
                onClick={() => setFilters(f => ({ ...f, size: s }))}
              >{s}</button>
            ))}
          </div>
        </div>

        {/* In-stock toggle + count */}
        <div className={styles.right}>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={filters.inStockOnly}
              onChange={e => setFilters(f => ({ ...f, inStockOnly: e.target.checked }))}
              className={styles.toggleInput}
            />
            <span className={`${styles.toggleTrack} ${filters.inStockOnly ? styles.toggleOn : ''}`}>
              <span className={styles.toggleThumb} />
            </span>
            <span className={styles.toggleLabel}>In stock</span>
          </label>
          <span className={styles.count}>{count} items</span>
        </div>
      </div>
    </div>
  );
}
