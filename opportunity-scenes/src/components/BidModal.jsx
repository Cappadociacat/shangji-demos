import { useEffect } from 'react';
import { X, ShoppingCart, Check, ShieldCheck } from 'lucide-react';
import { fmtInt, fmtMoney } from '../lib/ui';

export function BidModal({ ids, products, onClose, onConfirm }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!ids || ids.length === 0) return null;
  const list = ids.map((id) => products[id]).filter(Boolean);
  const totalSales = list.reduce((s, p) => s + p.business.estMonthlySales, 0);
  const totalRevenue = list.reduce((s, p) => s + p.business.estRevenue, 0);
  const totalLowest = list.reduce((s, p) => s + p.business.platformLowest, 0);

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label="确认出价">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="bid-modal">
        <div className="modal-head">
          <div>
            <div className="modal-kicker">
              <ShoppingCart size={14} />
              出价确认
            </div>
            <h2>确认出价 {list.length} 个商品</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="关闭">
            <X size={17} />
          </button>
        </div>

        <div className="bid-list">
          {list.map((p) => (
            <div className="bid-row" key={p.id}>
              <img src={p.image} alt="" className="bid-thumb" />
              <div className="bid-text">
                <strong>{p.name}</strong>
                <span>
                  {p.category} · {p.opportunity}
                </span>
              </div>
              <div className="bid-cell">
                <em>参考价</em>
                <b>¥{fmtMoney(p.business.platformLowest)}</b>
              </div>
              <div className="bid-cell">
                <em>预计月销</em>
                <b>{fmtInt(p.business.estMonthlySales)} 件</b>
              </div>
              <div className="bid-cell">
                <em>预计收入</em>
                <b className="is-teal-text">¥{fmtMoney(p.business.estRevenue)}</b>
              </div>
            </div>
          ))}
        </div>

        <div className="bid-summary">
          <div>
            <span>参考价合计</span>
            <strong>¥{fmtMoney(totalLowest)}</strong>
          </div>
          <div>
            <span>预计月销合计</span>
            <strong>{fmtInt(totalSales)} 件</strong>
          </div>
          <div>
            <span>预计收入合计</span>
            <strong className="is-teal-text">¥{fmtMoney(totalRevenue)}</strong>
          </div>
        </div>

        <div className="bid-tip">
          <ShieldCheck size={14} />
          <span>提交后按参考价进入出价单；本页为方案演示，不会产生真实出价与资金动作。</span>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            再想想
          </button>
          <button type="button" className="btn btn-primary" onClick={onConfirm}>
            <Check size={15} />
            确认出价（演示）
          </button>
        </div>
      </div>
    </div>
  );
}
