import { fmtPrice } from '../lib/format';

export function MiniProductCard({ product, submittedPrice = null, onBid }) {
  const submitted = submittedPrice !== null && submittedPrice !== undefined;
  return (
    <div className={`mini-card ${submitted ? 'is-bid' : ''}`}>
      <div className={`mini-thumb ${product.contain ? 'is-contain' : ''}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="mini-body">
        <p className="mini-title">{product.name}</p>
        <p className="mini-note">{product.evidence.split(' | ')[0]}</p>
        <div className="mini-foot">
          <span className="mini-price">
            <small>¥</small>
            {fmtPrice(product.price)}
          </span>
          <button
            type="button"
            className={`mini-bid ${submitted ? 'is-submitted' : ''}`}
            onClick={() => onBid(product.id)}
          >
            {submitted ? `已出价 ¥${fmtPrice(submittedPrice)}` : '去出价'}
          </button>
        </div>
      </div>
    </div>
  );
}
