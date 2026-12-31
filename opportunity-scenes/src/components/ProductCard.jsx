import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BadgePercent,
  ChevronDown,
  Star,
  Check,
  History,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { fmtInt, fmtMoney } from '../lib/ui';

function Delta({ delta, dir, group }) {
  if (!delta) return null;
  let cls = 'is-neutral';
  if (dir === 'up') cls = group === 'demand' ? 'is-hot' : 'is-neutral';
  if (dir === 'down') cls = group === 'supply' ? 'is-good' : 'is-good';
  if (dir === 'alert') cls = 'is-hot';
  const Icon = dir === 'up' ? TrendingUp : dir === 'down' ? TrendingDown : Minus;
  return (
    <span className={`evd ${cls}`}>
      <Icon size={12} />
      {delta}
    </span>
  );
}

function EvidencePanel({ product }) {
  return (
    <div className="evidence-panel">
      <div className="evidence-top">
        <div>
          <strong>数据依据</strong>
          <span>近 30 天 · 按机会判断口径重组</span>
        </div>
        <span className="evidence-demo-note">演示样例数据</span>
      </div>

      <div className="evidence-grid">
        <div className="ev-group">
          <div className="ev-group-title">
            <span className="ev-group-icon is-demand">
              <TrendingUp size={13} />
            </span>
            需求在升温
          </div>
          {product.demand.map((m) => (
            <div className="ev-row" key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
              <Delta delta={m.delta} dir={m.dir} group="demand" />
            </div>
          ))}
        </div>

        <div className="ev-group">
          <div className="ev-group-title">
            <span className="ev-group-icon is-supply">
              <TrendingDown size={13} />
            </span>
            供给在收紧
          </div>
          {product.supply.map((m) => (
            <div className="ev-row" key={m.label}>
              <span>{m.label}</span>
              <strong>{m.value}</strong>
              <Delta delta={m.delta} dir={m.dir} group="supply" />
            </div>
          ))}
        </div>

        <div className="ev-group">
          <div className="ev-group-title">
            <span className="ev-group-icon is-biz">
              <Sparkles size={13} />
            </span>
            生意值不值得做
          </div>
          <div className="ev-row">
            <span>预计月销量</span>
            <strong>{fmtInt(product.business.estMonthlySales)} 件</strong>
          </div>
          <div className="ev-row">
            <span>平台月销量</span>
            <strong>{fmtInt(product.business.platformMonthlySales)} 件</strong>
          </div>
          <div className="ev-row">
            <span>平台最低价</span>
            <strong>¥{fmtMoney(product.business.platformLowest)}</strong>
          </div>
          <div className="ev-row">
            <span>预计收入</span>
            <strong className="is-teal-text">¥{fmtMoney(product.business.estRevenue)}</strong>
          </div>
        </div>
      </div>

      <div className="evidence-verdict">
        <Sparkles size={14} />
        <span>
          <b>机会判断：</b>
          {product.verdict}
        </span>
      </div>
    </div>
  );
}

export function ProductCard({
  product,
  merchantId,
  selectable = false,
  selected = false,
  onToggleSelect,
  submitted = false,
  onBid,
  favorite = false,
  onToggleFavorite,
  focusProductId = null,
}) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    if (focusProductId && focusProductId === product.id) {
      setExpanded(true);
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusProductId, product.id]);

  const hadBid = product.bidBy.includes(merchantId);

  return (
    <article
      ref={cardRef}
      className={`product-card ${expanded ? 'is-expanded' : ''} ${selected ? 'is-selected' : ''}`}
    >
      <div className="pc-main">
        {selectable && (
          <button
            type="button"
            role="checkbox"
            aria-checked={selected}
            aria-label={`选择 ${product.name}`}
            className={`pc-check ${selected ? 'is-on' : ''}`}
            onClick={() => onToggleSelect(product.id)}
          >
            {selected && <Check size={13} strokeWidth={2.6} />}
          </button>
        )}

        <div className="pc-thumb">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pc-body">
          <div className="pc-title-row">
            <h3>{product.name}</h3>
            <button
              type="button"
              className={`pc-fav ${favorite ? 'is-on' : ''}`}
              aria-label={favorite ? '取消收藏商品' : '收藏商品'}
              onClick={() => onToggleFavorite(product.id)}
            >
              <Star size={16} fill={favorite ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="pc-tags">
            <span className="ptag pt-cat">{product.category}</span>
            <span className="ptag">{product.audience}</span>
            <span className="ptag pt-opp">{product.opportunity}</span>
            <span className="ptag">{product.feature}</span>
          </div>

          <div className="pc-insight">
            <AlertCircle size={14} />
            <span>{product.insight}</span>
          </div>

          <div className="pc-metrics">
            <div className="pc-metric">
              <span>预计月销</span>
              <strong>{fmtInt(product.business.estMonthlySales)} 件</strong>
            </div>
            <div className="pc-metric">
              <span>平台最低价</span>
              <strong>¥{fmtMoney(product.business.platformLowest)}</strong>
            </div>
            <div className="pc-metric">
              <span>预计收入</span>
              <strong className="is-teal-text">¥{fmtMoney(product.business.estRevenue)}</strong>
            </div>
          </div>

          <div className="pc-benefit">
            <BadgePercent size={13} />
            <span>{product.benefit}</span>
          </div>

          <div className="pc-actions">
            <button
              type="button"
              className="link-btn pc-evidence-toggle"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? '收起数据依据' : '看数据依据'}
              <ChevronDown size={14} className={expanded ? 'is-rot' : ''} />
            </button>

            <div className="pc-actions-right">
              {hadBid && (
                <span className="pc-history">
                  <History size={13} />
                  你曾出价过
                </span>
              )}
              <button
                type="button"
                className={`btn btn-sm ${submitted ? 'btn-submitted' : 'btn-primary'}`}
                disabled={submitted}
                onClick={() => onBid(product.id)}
              >
                {submitted ? (
                  <>
                    <Check size={14} />
                    已出价
                  </>
                ) : (
                  '去出价'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {expanded && <EvidencePanel product={product} />}
    </article>
  );
}
