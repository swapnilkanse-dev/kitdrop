'use client';
import { useState } from 'react';
import FilterBar from './FilterBar';
import JerseyCard from './JerseyCard';
import styles from './ShopSection.module.css';

export default function ShopSection({ jerseys, teams }) {
  const [filters, setFilters] = useState({
    search: '',
    team: 'All',
    size: 'All',
    inStockOnly: false,
  });

  const filtered = jerseys.filter(j => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!`${j.name} ${j.team} ${j.edition} ${j.year}`.toLowerCase().includes(q)) return false;
    }
    if (filters.team !== 'All' && j.team !== filters.team) return false;
    if (filters.size !== 'All' && !j.sizes.includes(filters.size)) return false;
    if (filters.inStockOnly && !j.inStock) return false;
    return true;
  });

  return (
    <>
      <FilterBar teams={teams} filters={filters} setFilters={setFilters} count={filtered.length} />
      <div className={styles.wrap}>
        <div className={styles.inner}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>All Kits</h2>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyIcon}>🔍</p>
              <p className={styles.emptyText}>No jerseys match your filters.</p>
              <button className={styles.emptyReset} onClick={() => setFilters({ search: '', team: 'All', size: 'All', inStockOnly: false })}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map(j => <JerseyCard key={j.id} jersey={j} />)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
