import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { topics, getTopicProducts } from '../data/catalog';
import { MiniProductCard } from './MiniProductCard';

export function TopicsScreen({ onBack, onOpenTopic, submitted, onBid }) {
  return (
    <div className="screen topics-screen">
      <header className="topbar-m is-simple">
        <button type="button" className="icon-btn-m" aria-label="返回" onClick={onBack}>
          <ChevronLeft size={24} strokeWidth={1.9} />
        </button>
        <h1>全部专题</h1>
        <span className="topbar-space" />
      </header>

      <div className="all-topics">
        {topics.map((t) => {
          const products = [...getTopicProducts(t.id)].sort((a, b) => b.score - a.score);
          return (
            <section className={`topic-section tone-${t.tone}`} key={t.id}>
              <button
                type="button"
                className="ts-head"
                onClick={() => onOpenTopic(t.id, 'topics')}
              >
                <span className="ts-head-top">
                  <span className="ts-status">
                    <span className="ts-dot" />
                    {t.statusLabel}
                  </span>
                  <span className="ts-more">
                    更多
                    <ChevronRight size={15} />
                  </span>
                </span>
                <span className="ts-title">{t.title}</span>
                <span className="ts-hook">{t.hook}</span>
              </button>

              <div className="ts-tips">
                <p>
                  <em>选品 tip 1</em>
                  {t.tips[0]}
                </p>
                <p>
                  <em>选品 tip 2</em>
                  {t.tips[1]}
                </p>
              </div>

              <div className="ts-previews">
                {products.slice(0, 2).map((p) => (
                  <MiniProductCard
                    key={p.id}
                    product={p}
                    submittedPrice={submitted[p.id] ?? null}
                    onBid={onBid}
                  />
                ))}
              </div>

              <button
                type="button"
                className="ts-view-all"
                onClick={() => onOpenTopic(t.id, 'topics')}
              >
                查看专题商品
                <ArrowRight size={14} />
              </button>
            </section>
          );
        })}
      </div>

      <div className="list-footnote topics-footnote">
        专题来自站内搜索聚合与站外趋势 · 已审核 · 演示样例数据
      </div>
    </div>
  );
}
