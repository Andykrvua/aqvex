import styles from './Header.module.css';

const FIGMA_LOGO = 'https://www.figma.com/api/mcp/asset/dc0094e5-eef3-49c3-bafe-6769e43acbb4';

interface HeaderProps {
  search: string;
  onSearch: (value: string) => void;
}

export default function Header({ search, onSearch }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <img src={FIGMA_LOGO} alt="AQVEX" className={styles.logoImg} />
        </div>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>
            {/* Figma: Search frame 21×21 */}
            <svg width="21" height="21" viewBox="0 0 21 21" fill="none">
              <circle cx="9.5" cy="9.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M14.5 14.5L19 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Поиск"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      </div>
    </header>
  );
}
