import styles from './Badge.module.css';

const badgeMap = {
  'Sale':        'sale',
  'New Arrival': 'new',
  'Hot':         'hot',
  'Limited':     'limited',
  'ISL':         'isl',
  'Out of Stock':'oos',
};

export default function Badge({ text }) {
  if (!text) return null;
  const variant = badgeMap[text] || 'default';
  return <span className={`${styles.badge} ${styles[variant]}`}>{text}</span>;
}
