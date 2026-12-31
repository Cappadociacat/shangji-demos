import { Star, X, Package, Layers } from 'lucide-react';
import { products } from '../data/products';
import { scenes } from '../data/scenes';

export function FavoritesPanel({
  favorites,
  onClose,
  onOpenProduct,
  onOpenScene,
  onRemoveProduct,
  onRemoveScene,
}) {
  const productIds = favorites.products;
  const sceneIds = favorites.scenes;
  const empty = productIds.length === 0 && sceneIds.length === 0;

  return (
    <div className="fav-panel" role="dialog" aria-label="我的收藏">
      <div className="fav-head">
        <div className="fav-title">
          <Star size={15} />
          <span>我的收藏</span>
          <span className="fav-count">{productIds.length + sceneIds.length}</span>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭收藏">
          <X size={15} />
        </button>
      </div>

      {empty ? (
        <div className="fav-empty">
          <Star size={22} strokeWidth={1.6} />
          <p>还没有收藏</p>
          <span>点商品卡右上角的星标，或场景里的「收藏场景」。</span>
        </div>
      ) : (
        <div className="fav-body">
          {sceneIds.length > 0 && (
            <div className="fav-section">
              <div className="fav-section-label">机会场景</div>
              {sceneIds.map((id) => {
                const s = scenes[id];
                if (!s) return null;
                return (
                  <div className="fav-item" key={id}>
                    <button type="button" className="fav-item-main" onClick={() => onOpenScene(id)}>
                      <span className="fav-item-icon tone-teal">
                        <Layers size={14} />
                      </span>
                      <span className="fav-item-text">
                        <strong>{s.title}</strong>
                        <em>
                          {s.familyLabel} · {s.familyTag}
                        </em>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="取消收藏场景"
                      onClick={() => onRemoveScene(id)}
                    >
                      <X size={13} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          {productIds.length > 0 && (
            <div className="fav-section">
              <div className="fav-section-label">商品</div>
              {productIds.map((id) => {
                const p = products[id];
                if (!p) return null;
                return (
                  <div className="fav-item" key={id}>
                    <button type="button" className="fav-item-main" onClick={() => onOpenProduct(id)}>
                      <img src={p.image} alt="" className="fav-thumb" />
                      <span className="fav-item-text">
                        <strong>{p.name}</strong>
                        <em>
                          {p.category} · 预计月销 {p.business.estMonthlySales}
                        </em>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="取消收藏商品"
                      onClick={() => onRemoveProduct(id)}
                    >
                      <X size={13} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
