import { ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryTopics, getTopicProducts } from '../data/catalog';
import { ProductCard } from './ProductCard';

export function TopicGallery({
  onBack,
  onSelectTopic,
  favorites,
  submitted,
  onToggleFavorite,
  onBid,
}) {
  return (
    <div className="gallery-view">
      <div className="gallery-top">
        <button type="button" className="back-btn" onClick={onBack}>
          <ChevronLeft size={17} strokeWidth={1.9} />
          返回
        </button>
        <span className="gallery-count">共 {galleryTopics.length} 个热门专题</span>
      </div>

      <div className="topic-grid">
        {galleryTopics.map((topic) => {
          const items = getTopicProducts(topic.id).slice(0, 3);
          return (
            <section
              key={topic.id}
              className={`topic-section tone-${topic.tone}`}
              aria-labelledby={`gallery-topic-${topic.id}`}
            >
              <div className="ts-head">
                <div className="ts-head-left">
                  <span className="ts-dot" aria-hidden="true" />
                  <h2 id={`gallery-topic-${topic.id}`}>{topic.title}</h2>
                  <p>{topic.description}</p>
                </div>
                <button
                  type="button"
                  className="ts-more"
                  onClick={() => onSelectTopic(topic.id)}
                  aria-label={`查看${topic.title}专题商品`}
                >
                  更多
                  <ChevronRight size={14} strokeWidth={2} />
                </button>
              </div>

              <div className="ts-tips">
                {topic.tips.map((tip) => (
                  <p key={tip.label}>
                    <em>{tip.label}</em>
                    <span>{tip.text}</span>
                  </p>
                ))}
              </div>

              <div className="ts-previews">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    topic={topic}
                    compact
                    showTopicBadge={false}
                    favorite={favorites.includes(product.id)}
                    submittedPrice={submitted[product.id] ?? null}
                    onToggleFavorite={onToggleFavorite}
                    onBid={onBid}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
