import { useEffect, useMemo, useState } from 'react';
import { X, ReceiptText, ChevronRight, Wallet } from 'lucide-react';
import { calcIncome, fmtMoney, fmtPrice } from '../lib/format';

function Sheet({ onClose, label, children }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="sheet-root">
      <div className="sheet-backdrop" onClick={onClose} />
      <section className="sheet" role="dialog" aria-modal="true" aria-label={label}>
        <div className="sheet-grabber" />
        {children}
      </section>
    </div>
  );
}

export function BidSheet({ product, topic, submittedPrice, onClose, onConfirm }) {
  const [price, setPrice] = useState(String(submittedPrice ?? product.price));
  const submitted = submittedPrice !== null && submittedPrice !== undefined;
  const numeric = Number(price);
  const valid = Number.isFinite(numeric) && numeric > 0;
  const income = useMemo(
    () => (valid ? calcIncome(numeric, product.feeRate) : 0),
    [valid, numeric, product.feeRate]
  );

  return (
    <Sheet onClose={onClose} label={`${product.name} 出价`}>
      <div className="sheet-head">
        <div>
          <div className="sheet-kicker">
            <ReceiptText size={14} />
            出价确认
          </div>
          <h2>{submitted ? '更新出价' : '去出价'}</h2>
        </div>
        <button type="button" className="sheet-close" aria-label="关闭" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="bid-product">
        <div className={`bid-thumb ${product.contain ? 'is-contain' : ''}`}>
          <img src={product.image} alt={product.name} />
        </div>
        <div className="bid-product-text">
          <strong>{product.name}</strong>
          <div className="bid-tags">
            {topic && (
              <span className={`ptag is-topic tone-${topic.tone}`}>
                <span className="ptag-dot" />
                {topic.shortTitle}
              </span>
            )}
            {product.shortageSpecs > 0 && <span className="ptag is-hot">热销缺货</span>}
            <span className="ptag is-fee">费率{(product.feeRate * 100).toFixed(2)}%</span>
          </div>
        </div>
      </div>

      <div className="bid-ref">
        <div>
          <span>7日均价</span>
          <strong>¥{fmtPrice(product.price)}</strong>
        </div>
        <div>
          <span>近 7 日均价涨幅</span>
          <strong className="is-up">▲ {product.priceChange}%</strong>
        </div>
        <div>
          <span>7日销量</span>
          <strong>{product.sales7d}</strong>
        </div>
      </div>

      <label className="bid-label" htmlFor="bid-price">
        你的出价
      </label>
      <div className={`bid-input-wrap ${valid ? '' : 'is-error'}`}>
        <span>¥</span>
        <input
          id="bid-price"
          type="text"
          inputMode="decimal"
          value={price}
          onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ''))}
          placeholder="输入出价金额"
          autoComplete="off"
        />
      </div>
      <div className="bid-quick">
        <button type="button" onClick={() => setPrice(String(product.price))}>
          按 7 日均价 ¥{fmtPrice(product.price)}
        </button>
      </div>

      <div className="bid-income">
        <div>
          <span>预估单件收入</span>
          <strong>¥{fmtMoney(income)}</strong>
        </div>
        <em>已扣费率 {(product.feeRate * 100).toFixed(2)}%</em>
      </div>

      <p className="bid-tip">
        出价提交后，买家下单即按此价成交；本页为演示，不会产生真实交易。
      </p>

      <button
        type="button"
        className="sheet-primary"
        disabled={!valid}
        onClick={() => onConfirm(product.id, numeric)}
      >
        {submitted ? '更新出价（演示）' : '确认出价（演示）'}
      </button>
    </Sheet>
  );
}

export function BidsSheet({ submitted, products, topicsById, onClose, onEdit }) {
  const entries = Object.entries(submitted)
    .map(([id, price]) => ({ product: products[id], price }))
    .filter((e) => e.product);

  return (
    <Sheet onClose={onClose} label="我的出价单">
      <div className="sheet-head">
        <div>
          <div className="sheet-kicker">
            <Wallet size={14} />
            出价单
          </div>
          <h2>我的出价单{entries.length > 0 ? `（${entries.length}）` : ''}</h2>
        </div>
        <button type="button" className="sheet-close" aria-label="关闭" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      {entries.length === 0 ? (
        <div className="bids-empty">
          <div className="bids-empty-icon">
            <ReceiptText size={24} />
          </div>
          <strong>还没有出价</strong>
          <span>回到专题里，挑一件合适的商品。</span>
          <button type="button" className="sheet-primary" onClick={onClose}>
            去看机会
          </button>
        </div>
      ) : (
        <>
          <div className="bids-list">
            {entries.map(({ product, price }) => {
              const topic = topicsById[product.topicId];
              return (
                <div className="bid-row" key={product.id}>
                  <div className={`bid-row-thumb ${product.contain ? 'is-contain' : ''}`}>
                    <img src={product.image} alt="" />
                  </div>
                  <div className="bid-row-main">
                    <strong>{product.name}</strong>
                    <span>
                      {topic?.shortTitle} · 你的出价 <b>¥{fmtPrice(price)}</b>
                    </span>
                  </div>
                  <button type="button" className="bid-row-edit" onClick={() => onEdit(product.id)}>
                    改价
                    <ChevronRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
          <p className="bid-tip">以上为演示出价，不会产生真实交易。</p>
          <button type="button" className="sheet-primary" onClick={onClose}>
            继续看出价机会
          </button>
        </>
      )}
    </Sheet>
  );
}
