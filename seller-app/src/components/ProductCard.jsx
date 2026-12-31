import { Star } from 'lucide-react';
import { getProductTags } from '../data/catalog';
import { fmtPrice } from '../lib/format';

function TriUp() {
  return <span className="tri-up" aria-hidden="true" />;
}

export function ProductCard({
  product,
  topic,
  showTopicTag = true,
  favorite = false,
  submittedPrice = null,
  onToggleFavorite,
  onBid,
}) {
  const tags = getProductTags(product, showTopicTag ? topic : null);
  const submitted = submittedPrice !== null && submittedPrice !== undefined;

  return (
    <article className={`pcard ${submitted ? 'is-bid' : ''}`}>
      <div className={`pc-thumb ${product.contain ? 'is-contain' : ''}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="pc-content">
        <h3 className="pc-title">{product.name}</h3>

        <button
          type="button"
          className={`pc-star ${favorite ? 'is-on' : ''}`}
          aria-label={favorite ? `取消收藏 ${product.name}` : `收藏 ${product.name}`}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Star size={19} strokeWidth={1.7} fill={favorite ? 'currentColor' : 'none'} />
        </button>

        <div className="pc-tags">
          {tags.map((tag) => (
            <span key={tag.label} className={`ptag ${tag.type === 'topic' ? `is-topic tone-${tag.tone}` : `is-${tag.type}`}`}>
              {tag.type === 'topic' && <span className="ptag-dot" />}
              {tag.label}
            </span>
          ))}
        </div>

        <p className="pc-evidence">{product.evidence}</p>

        <div className="pc-bottom">
          <div className="pc-price-info">
            <div className="pc-price-line">
              <span className="pc-price">
                <small>¥</small>
                {fmtPrice(product.price)}
              </span>
              <span className="pmeta">
                7日均价 <TriUp />
                {product.priceChange}%
              </span>
              {submitted && <span className="pc-bid-flag">已出价</span>}
            </div>
            <div className="pc-price-line is-sub">
              <span className="pmeta">
                7日销量 {product.sales7d} <TriUp />
                {product.salesGrowth}%
              </span>
              {submitted && (
                <span className="pmeta pc-sub-price">
                  你的出价 ¥{fmtPrice(submittedPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            className={`bid-btn ${submitted ? 'is-submitted' : ''}`}
            onClick={() => onBid(product.id)}
          >
            {submitted ? '已出价' : '去出价'}
          </button>
        </div>
      </div>
    </article>
  );
}
