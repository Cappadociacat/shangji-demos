import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Star, ShieldCheck, BarChart3 } from 'lucide-react';
import { topicById, getTopicProducts } from '../data/catalog';
import { calcIncome } from '../lib/format';
import { ProductCard } from './ProductCard';

const sortTabs = [
  { id: 'overall', label: '综合' },
  { id: 'shortage', label: '缺口优先' },
  { id: 'growth', label: '涨速优先' },
  { id: 'income', label: '收益优先' },
];

export function TopicDetail({
  topicId,
  favorites,
  submitted,
  onBack,
  onToggleFavoriteTopic,
  onToggleFavorite,
  onBid,
}) {
  const [sort, setSort] = useState('overall');
  const topic = topicById[topicId];

  useEffect(() => {
    setSort('overall');
  }, [topicId]);

  const products = useMemo(() => {
    if (!topic) return [];
    const list = [...getTopicProducts(topic.id)];
    if (sort === 'shortage') {
      list.sort(
        (a, b) =>
          b.shortageSpecs - a.shortageSpecs ||
          b.canFill - a.canFill ||
          b.score - a.score
      );
    } else if (sort === 'growth') {
      list.sort((a, b) => b.searchGrowth - a.searchGrowth || b.score - a.score);
    } else if (sort === 'income') {
      list.sort(
        (a, b) =>
          calcIncome(b.price, b.feeRate) - calcIncome(a.price, a.feeRate) ||
          b.score - a.score
      );
    } else {
      list.sort((a, b) => b.score - a.score);
    }
    return list;
  }, [topic, sort]);

  if (!topic) return null;

  const isFav = favorites.topics.includes(topic.id);

  return (
    <div className={`screen topic-detail tone-${topic.tone}`}>
      <header className="topbar-m is-simple">
        <button type="button" className="icon-btn-m" aria-label="返回" onClick={onBack}>
          <ChevronLeft size={24} strokeWidth={1.9} />
        </button>
        <h1>专题详情</h1>
        <button
          type="button"
          className={`icon-btn-m td-fav-btn ${isFav ? 'is-on' : ''}`}
          aria-label={isFav ? '取消收藏专题' : '收藏专题'}
          onClick={() => onToggleFavoriteTopic(topic.id)}
        >
          <Star size={21} strokeWidth={1.8} fill={isFav ? 'currentColor' : 'none'} />
        </button>
      </header>

      <section className="td-hero">
        <div className="td-hero-top">
          <span className="td-status">
            <span className="td-status-dot" />
            {topic.statusLabel}
          </span>
          <span className="td-kind">机会专题</span>
        </div>
        <h2>{topic.title}</h2>
        <p className="td-hook">{topic.hook}</p>

        <div className="td-facts">
          <div>
            <strong className="is-up">+{topic.searchGrowth}%</strong>
            <span>近 7 日搜索</span>
          </div>
          <div>
            <strong>{topic.sales7d.toLocaleString()}</strong>
            <span>7 日成交</span>
          </div>
          <div>
            <strong>{topic.searches7d.toLocaleString()}</strong>
            <span>7 日搜索人数</span>
          </div>
        </div>

        <div className="td-tips">
          <p>
            <em>选品 Tip 1</em>
            {topic.tips[0]}
          </p>
          <p>
            <em>选品 Tip 2</em>
            {topic.tips[1]}
          </p>
        </div>

        <div className="td-source">
          <ShieldCheck size={12} />
          <span>{topic.source}</span>
        </div>
      </section>

      <div className="td-sorttabs" role="tablist" aria-label="专题内商品排序">
        {sortTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={sort === t.id}
            className={`td-sorttab ${sort === t.id ? 'is-active' : ''}`}
            onClick={() => setSort(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="plist td-plist">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            topic={topic}
            showTopicTag={false}
            favorite={favorites.products.includes(p.id)}
            submittedPrice={submitted[p.id] ?? null}
            onToggleFavorite={onToggleFavorite}
            onBid={onBid}
          />
        ))}
      </div>

      <div className="td-after">
        <div className="td-after-row">
          <BarChart3 size={13} />
          <span>排序参考：你对专题下商品的点击率、出价率 × 机会效率（演示）。</span>
        </div>
      </div>
    </div>
  );
}
