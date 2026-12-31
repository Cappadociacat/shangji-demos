import { Check, Star, TrendingUp } from 'lucide-react';
import { fmtInt, fmtMoney } from '../lib/format';

export function ProductCard({
  product,
  topic,
  compact = false,
  showTopicBadge = true,
  favorite = false,
  submittedPrice = null,
  onToggleFavorite,
  onBid,
  onOpenTopic,
}) {
  const submitted = submittedPrice !== null && submittedPrice !== undefined;

  return (
    <article className={`product-card ${compact ? 'is-compact' : ''} ${submitted ? 'is-submitted' : ''}`}>
      {showTopicBadge && !compact && topic && (
        <button
          type="button"
          className={`pc-topic-badge tone-${topic.tone}`}
          onClick={() => onOpenTopic?.(topic.id)}
          title={`查看专题：${topic.title}`}
        >
          <span className="pc-topic-dot" />
          {topic.title}
        </button>
      )}

      <div className="pc-main">
        <div className={`pc-thumb ${product.contain ? 'is-contain' : ''}`}>
          <img src={product.image} alt={product.name} />
        </div>

        <div className="pc-body">
          <h3 className="pc-title">{product.name}</h3>

          <div className="pc-tags">
            {product.tags.map((tag) => (
              <span key={tag.label} className={`pc-tag is-${tag.tone}`}>
                {tag.label}
              </span>
            ))}
          </div>

          <div className="pc-evidence">
            {product.evidence.map((segment, index) => (
              <span key={segment} className="pc-evidence-part">
                {index > 0 && <i className="pc-evidence-sep" aria-hidden="true">|</i>}
                <span className={index < 2 ? 'is-warm' : 'is-muted'}>{segment}</span>
              </span>
            ))}
          </div>

          <div className="pc-footer">
            <div className="pc-metrics">
              <span className="pc-metric">
                <em>最低价</em>
                <b>¥{fmtMoney(product.lowestPrice)}</b>
              </span>
              <span className="pc-metric">
                <em>预计收入</em>
                <b className="is-revenue">¥{fmtMoney(product.estRevenue)}</b>
              </span>
              <span className="pc-metric">
                <em>平台月销量</em>
                <b>
                  {fmtInt(product.platformSales)}
                  <TrendingUp size={11} strokeWidth={2.2} className="pc-trend-icon" />
                </b>
              </span>
            </div>

            <div className="pc-actions">
              <button
                type="button"
                className={`pc-star ${favorite ? 'is-on' : ''}`}
                aria-label={favorite ? `取消收藏 ${product.name}` : `收藏 ${product.name}`}
                aria-pressed={favorite}
                onClick={() => onToggleFavorite?.(product.id)}
              >
                <Star size={17} strokeWidth={1.7} fill={favorite ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className={`pc-bid ${submitted ? 'is-submitted' : ''}`}
                onClick={() => onBid?.(product.id)}
                title={submitted ? `已出价 ¥${fmtMoney(submittedPrice)}，点击可改价` : '去出价'}
              >
                {submitted ? (
                  <>
                    <Check size={12} strokeWidth={2.5} />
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
    </article>
  );
}
