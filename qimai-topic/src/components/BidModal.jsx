import { useEffect, useMemo, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { fmtInt, fmtMoney } from '../lib/format';

export function BidModal({ product, submittedPrice, onClose, onConfirm }) {
  const initial = submittedPrice ?? product?.lowestPrice ?? 0;
  const [price, setPrice] = useState(String(initial));

  useEffect(() => {
    setPrice(String(initial));
  }, [initial, product?.id]);

  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const numericPrice = Number(price);
  const valid = Number.isFinite(numericPrice) && numericPrice > 0;

  const estRevenue = useMemo(() => {
    if (!valid || !product || !product.lowestPrice) return 0;
    return (numericPrice / product.lowestPrice) * product.estRevenue;
  }, [numericPrice, product, valid]);

  if (!product) return null;

  function handleSubmit(event) {
    event.preventDefault();
    if (!valid) return;
    onConfirm(product.id, Number(numericPrice.toFixed(2)));
  }

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label="确认出价">
      <button type="button" className="modal-backdrop" aria-label="关闭出价弹窗" onClick={onClose} />
      <form className="modal-card bid-modal" onSubmit={handleSubmit}>
        <div className="modal-head">
          <div>
            <span className="modal-kicker">出价确认</span>
            <h2>{submittedPrice != null ? '调整出价' : '确认出价'}</h2>
          </div>
          <button type="button" className="icon-close" aria-label="关闭" onClick={onClose}>
            <X size={17} />
          </button>
        </div>

        <div className="bid-product">
          <div className={`bid-thumb ${product.contain ? 'is-contain' : ''}`}>
            <img src={product.image} alt={product.name} />
          </div>
          <div className="bid-product-info">
            <strong>{product.name}</strong>
            <div className="bid-product-tags">
              {product.tags.map((tag) => (
                <span key={tag.label} className={`pc-tag is-${tag.tone}`}>
                  {tag.label}
                </span>
              ))}
            </div>
            <span className="bid-product-meta">
              平台月销量 {fmtInt(product.platformSales)} 件 · 参考最低价 ¥{fmtMoney(product.lowestPrice)}
            </span>
          </div>
        </div>

        <label className="bid-field" htmlFor="bid-price">
          <span>你的出价</span>
          <div className="bid-input-wrap">
            <i>¥</i>
            <input
              id="bid-price"
              type="number"
              min="0.01"
              step="0.01"
              inputMode="decimal"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              autoFocus
            />
          </div>
        </label>

        <div className="bid-quick">
          <button type="button" onClick={() => setPrice(String(product.lowestPrice))}>
            按最低价 ¥{fmtMoney(product.lowestPrice)}
          </button>
          <button
            type="button"
            onClick={() => setPrice(String(Number((product.lowestPrice * 1.05).toFixed(2))))}
          >
            +5% 抢量
          </button>
        </div>

        <div className="bid-summary">
          <div>
            <span>预计月销量</span>
            <strong>{fmtInt(product.platformSales)} 件</strong>
          </div>
          <div>
            <span>预计收入</span>
            <strong className="is-revenue">
              {valid ? `¥${fmtMoney(Number(estRevenue.toFixed(2)))}` : '—'}
            </strong>
          </div>
        </div>

        <div className="bid-tip">
          <ShieldCheck size={14} />
          <span>预计收入按参考价比例估算，仅作演示，不会产生真实出价与资金动作。</span>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            再想想
          </button>
          <button type="submit" className="btn btn-primary" disabled={!valid}>
            <Check size={15} />
            {submittedPrice != null ? '更新出价（演示）' : '确认出价（演示）'}
          </button>
        </div>
      </form>
    </div>
  );
}
