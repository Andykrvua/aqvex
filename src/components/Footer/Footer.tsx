import styles from './Footer.module.css';

// Assets from Figma (valid 7 days)
const FIGMA_FOOTER_BG  = 'https://www.figma.com/api/mcp/asset/8ea32184-b8ad-44ac-9d65-530bfc7e5a1b';
const FIGMA_LOGO_MARK  = 'https://www.figma.com/api/mcp/asset/c5721b34-9b0a-467b-852d-2adc21c01863';
const FIGMA_MASTERCARD = 'https://www.figma.com/api/mcp/asset/54d8d7c3-e3f2-4f8f-b100-2c61c82f769e';
const FIGMA_VISA       = 'https://www.figma.com/api/mcp/asset/3ced9fb8-b1fb-4ee5-acd7-bd5a4e850c21';
const FIGMA_GPAY       = 'https://www.figma.com/api/mcp/asset/3377b2ca-01ea-4f96-a9ff-434ddf2aaf34';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <img src={FIGMA_FOOTER_BG} alt="" className={styles.bg} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.left}>
          <img src={FIGMA_LOGO_MARK} alt="AQVEX" className={styles.logoMark} />
          <span className={styles.copyright}>AQVEX © 2026 | Все права защищены</span>
        </div>
        <div className={styles.payments}>
          {/* Mastercard: 77×34 */}
          <img src={FIGMA_MASTERCARD} alt="Mastercard" width={77} height={34} className={styles.payIcon} />
          {/* Visa: 69×34 */}
          <img src={FIGMA_VISA} alt="Visa" width={69} height={34} className={styles.payIcon} />
          {/* GPay: 64×34 */}
          <img src={FIGMA_GPAY} alt="Google Pay" width={64} height={34} className={styles.payIcon} />
        </div>
      </div>
    </footer>
  );
}
