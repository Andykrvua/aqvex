import { useState, useRef, useEffect } from 'react';
import type { Product } from '../../types/product';
import { getImageUrl } from '../../api/products';
import styles from './ProductCard.module.css';

// Assets from Figma (valid 7 days)
const FIGMA_PRODUCT_PLACEHOLDER = 'https://www.figma.com/api/mcp/asset/ac2969f0-0962-4b23-bdc9-2abab56a3461';
// imgAddToWishes1 — the actual rating star used in review_block in Figma
const FIGMA_STAR         = 'https://www.figma.com/api/mcp/asset/3dfba5ea-8d57-443c-adac-11ff07f02b83';
const FIGMA_ACCEPT_CIRCLE = 'https://www.figma.com/api/mcp/asset/397fe48a-99bf-42fc-b671-b0cd25b4e880';
const FIGMA_CART_ICON    = 'https://www.figma.com/api/mcp/asset/de01b4a1-f6c4-4172-9d97-002aa89eafc6';
const FIGMA_CHEVRON_DOWN = 'https://www.figma.com/api/mcp/asset/65de6925-0d96-4ab4-a4af-6c0c33f58f6a';
const FIGMA_TAG_FRONT    = 'https://www.figma.com/api/mcp/asset/21cdaf3b-74aa-4b9e-a795-249ac56dde05';
const FIGMA_TAG_BACK     = 'https://www.figma.com/api/mcp/asset/1e17c1a8-2bb1-4847-800b-228e300619ab';

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <div className={styles.reviewRow}>
      <div className={styles.stars}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={styles.starWrap}>
            <img
              src={FIGMA_STAR}
              alt=""
              width={12}
              height={14}
              style={{ opacity: i <= filled ? 1 : 0.2 }}
            />
          </span>
        ))}
      </div>
      <span className={styles.reviewCount}>{rating.toFixed(1)}</span>
    </div>
  );
}

function DiscountTag({ percent }: { percent: number }) {
  return (
    <span className={styles.discountTag}>
      <img src={FIGMA_TAG_FRONT} alt="" className={styles.tagFront} />
      <span className={styles.tagBody}>{percent}%</span>
      <img src={FIGMA_TAG_BACK} alt="" className={styles.tagBack} />
    </span>
  );
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgSrc, setImgSrc] = useState(getImageUrl(product.image));
  const [volumeOpen, setVolumeOpen] = useState(false);
  const volumeRef = useRef<HTMLDivElement>(null);
  const [selectedVolume, setSelectedVolume] = useState(
    product.selected_volume_id ?? product.volumes?.[0]?.id ?? ''
  );

  const currentVolume = product.volumes?.find((v) => v.id === selectedVolume);
  // Per requirements: only show volume selector if more than one option
  const hasVolumeChoice = (product.volumes?.length ?? 0) > 1;

  // Close volume dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (volumeRef.current && !volumeRef.current.contains(e.target as Node)) {
        setVolumeOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className={styles.card}>
      {/* Image */}
      <div className={styles.imageWrap}>
        <img
          className={styles.image}
          src={imgSrc}
          alt={product.name}
          onError={() => setImgSrc(FIGMA_PRODUCT_PLACEHOLDER)}
          loading="lazy"
        />
      </div>

      {/* Content — flex column with name growing to push bottom items down */}
      <div className={styles.content}>
        {/* Price line */}
        <div className={styles.priceLine}>
          {product.old_price && (
            <span className={styles.oldPrice}>{product.old_price}</span>
          )}
          <span className={styles.price}>
            {product.price} {product.currency}
          </span>
          {product.discount_percent && (
            <DiscountTag percent={product.discount_percent} />
          )}
        </div>

        {/* Name — grows to fill space, keeping bottom items aligned */}
        <p className={styles.name}>{product.name}</p>

        {/* Spacer pushes everything below to the card bottom */}
        <div className={styles.spacer} />

        {/* Rating */}
        <StarRating rating={product.rating} />

        {/* Status bar */}
        <div className={styles.statusBar}>
          <span className={styles.stockStatus}>
            <img
              src={FIGMA_ACCEPT_CIRCLE}
              alt=""
              width={16}
              height={16}
              style={{ opacity: product.in_stock ? 1 : 0.4 }}
            />
            {product.in_stock ? 'В наличии' : 'Нет в наличии'}
          </span>
          {product.category && (
            <span className={styles.category}>{product.category}</span>
          )}
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          {hasVolumeChoice && (
            <div className={styles.volumeWrapper} ref={volumeRef}>
              <button
                className={styles.volumeBtn}
                onClick={() => setVolumeOpen((v) => !v)}
              >
                {currentVolume?.label ?? 'Объём'}
                <img src={FIGMA_CHEVRON_DOWN} alt="" width={10} height={10} style={{ opacity: 0.3 }} />
              </button>
              {volumeOpen && (
                <div className={styles.volumeDropdown}>
                  {product.volumes!.map((v) => (
                    <button
                      key={v.id}
                      className={`${styles.volumeOption} ${v.id === selectedVolume ? styles.volumeOptionActive : ''} ${!v.in_stock ? styles.volumeOptionDisabled : ''}`}
                      onClick={() => { setSelectedVolume(v.id); setVolumeOpen(false); }}
                      disabled={!v.in_stock}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <button className={styles.cartBtn}>
            <img src={FIGMA_CART_ICON} alt="" width={26} height={26} />
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
