import { useEffect } from 'react';
import { Check, Star, X } from 'lucide-react';
import { products } from '../data/catalog';
import { fmtMoney } from '../lib/format';

export function FavoritesDrawer({ open, favoriteIds, submitted, onClose, onRemove, onBid }) {
  useEffect(() => {
    if (!open) return undefined;
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const items = favoriteIds.map((id) => products[id]).filter(Boolean);

  return (
    <div className="drawer-root" role="dialog" aria-modal="true" aria-label="我的收藏">
      <button type="button" className="drawer-backdrop" aria-label="关闭我的收藏" onClick={onClose} />
      <aside className="fav-drawer">
        <div className="fav-head">
          <div className="fav-head-title">
            <Star size={16} fill="currentColor" />
            <strong>我的收藏</strong>
            <span>{items.length}</span>
          </div>
          <button type="button" className="icon-close" aria-label="关闭" onClick={onClose}>
            <X size={17} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="fav-empty">
            <span className="fav-empty-icon">
              <Star size={24} strokeWidth={1.6} />
            </span>
            <strong>还没有收藏商品</strong>
            <p>点击商品卡上的星标，收藏后会汇总在这里，方便集中出价。</p>
          </div>
        ) : (
          <div className="fav-list">
            {items.map((product) => {
              const submittedPrice = submitted[product.id];
              const hasBid = submittedPrice !== null && submittedPrice !== undefined;
              return (
                <div className="fav-item" key={product.id}>
                  <div className={`fav-thumb ${product.contain ? 'is-contain' : ''}`}>
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="fav-info">
                    <strong>{product.name}</strong>
                    <div className="fav-tags">
                      {product.tags.slice(0, 2).map((tag) => (
                        <span key={tag.label} className={`pc-tag is-${tag.tone}`}>
                          {tag.label}
                        </span>
                      ))}
                    </div>
                    <div className="fav-meta">
                      <span>
                        最低价 <b>¥{fmtMoney(product.lowestPrice)}</b>
                      </span>
                      <span>
                        预计收入 <b className="is-revenue">¥{fmtMoney(product.estRevenue)}</b>
                      </span>
                    </div>
                    <div className="fav-actions">
                      <button
                        type="button"
                        className="fav-remove"
                        onClick={() => onRemove(product.id)}
                      >
                        取消收藏
                      </button>
                      <button
                        type="button"
                        className={`pc-bid ${hasBid ? 'is-submitted' : ''}`}
                        onClick={() => onBid(product.id)}
                      >
                        {hasBid ? (
                          <>
                            <Check size={12} strokeWidth={2.5} />
                            已出价 ¥{fmtMoney(submittedPrice)}
                          </>
                        ) : (
                          '去出价'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </aside>
    </div>
  );
}
