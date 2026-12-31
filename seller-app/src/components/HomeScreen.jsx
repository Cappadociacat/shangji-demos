import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Search,
  Camera,
  ShoppingBag,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import {
  topics,
  topicById,
  productList,
  getProductTags,
} from '../data/catalog';
import { normalizeQuery } from '../lib/format';
import { TopicCard } from './TopicCard';
import { ProductCard } from './ProductCard';

const topTabs = ['机会商品', '平台补贴', '立即变现', '现收现采'];
const sortChips = [
  { id: 'all', label: '全部' },
  { id: 'sales', label: '销量高' },
  { id: 'growth', label: '增速快' },
  { id: 'rising', label: '涨价中' },
];
const INITIAL_COUNT = 7;
const quickKeywords = ['AJ', '粉饼', '夹克', '香氛'];

export function HomeScreen({
  query,
  setQuery,
  favorites,
  submitted,
  onToggleFavorite,
  onBid,
  onOpenTopic,
  onOpenTopics,
  onOpenBids,
  onToast,
}) {
  const [sort, setSort] = useState('all');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
  }, [sort, query]);

  const q = normalizeQuery(query);

  const searchResult = useMemo(() => {
    if (!q) return { topics: [], products: [] };
    const hitTopics = topics.filter((t) =>
      [t.title, t.shortTitle, t.hook, t.statusLabel, t.source, ...t.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
    const hitProducts = productList
      .filter((p) => {
        const t = topicById[p.topicId];
        return [
          p.name,
          p.evidence,
          t.title,
          t.shortTitle,
          ...t.keywords,
          ...getProductTags(p, t).map((x) => x.label),
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);
      })
      .sort((a, b) => b.score - a.score);
    return { topics: hitTopics, products: hitProducts };
  }, [q]);

  const sortedProducts = useMemo(() => {
    const arr = [...productList];
    if (sort === 'sales') arr.sort((a, b) => b.sales7d - a.sales7d);
    else if (sort === 'growth') arr.sort((a, b) => b.searchGrowth - a.searchGrowth);
    else if (sort === 'rising') arr.sort((a, b) => b.priceChange - a.priceChange);
    else arr.sort((a, b) => b.score - a.score);
    return arr;
  }, [sort]);

  const shownProducts = expanded ? sortedProducts : sortedProducts.slice(0, INITIAL_COUNT);
  const submittedCount = Object.keys(submitted).length;
  const homeTopics = topics.slice(0, 4);

  return (
    <div className="screen home-screen">
      <header className="topbar-m">
        <button
          type="button"
          className="icon-btn-m"
          aria-label="返回"
          onClick={() => onToast('已在「机会商品」首页（演示）')}
        >
          <ChevronLeft size={24} strokeWidth={1.9} />
        </button>

        <div className="search-m">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="输入商品名/货号/条形码/SPUID"
            aria-label="搜索商品名、货号、条形码、SPUID 或专题"
          />
          {query ? (
            <button type="button" className="search-clear-m" aria-label="清空搜索" onClick={() => setQuery('')}>
              <X size={15} />
            </button>
          ) : null}
          <button
            type="button"
            className="search-camera"
            aria-label="拍照识图"
            onClick={() => onToast('拍照识图 / 扫码为演示占位')}
          >
            <Camera size={19} strokeWidth={1.7} />
          </button>
        </div>

        <button
          type="button"
          className="icon-btn-m bag-btn"
          aria-label={`我的出价单，已出价 ${submittedCount} 件`}
          onClick={onOpenBids}
        >
          <ShoppingBag size={23} strokeWidth={1.7} />
          {submittedCount > 0 && <span className="bag-badge">{submittedCount}</span>}
        </button>
      </header>

      <nav className="top-tabs" aria-label="商机功能">
        {topTabs.map((tab, idx) => (
          <button
            key={tab}
            type="button"
            className={`top-tab ${idx === 0 ? 'is-active' : ''}`}
            onClick={() => idx !== 0 && onToast(`「${tab}」为存量入口，本次改造聚焦「机会商品」`)}
          >
            {tab}
          </button>
        ))}
        <button
          type="button"
          className="top-tab top-tab-filter"
          onClick={() => onToast('筛选保留：品类 / 尺码 / 价格带（演示）')}
        >
          <SlidersHorizontal size={15} />
          筛选
        </button>
      </nav>

      {q ? (
        <div className="search-results">
          <div className="search-summary">
            <span>
              「{query.trim()}」找到 <b>{searchResult.topics.length}</b> 个专题 ·{' '}
              <b>{searchResult.products.length}</b> 件商品
            </span>
            <button type="button" className="search-reset" onClick={() => setQuery('')}>
              取消
            </button>
          </div>

          {searchResult.topics.length === 0 && searchResult.products.length === 0 ? (
            <div className="empty-m">
              <div className="empty-m-icon">
                <Search size={24} />
              </div>
              <strong>没有找到相关的专题或商品</strong>
              <span>换个关键词试试，比如：</span>
              <div className="empty-m-chips">
                {quickKeywords.map((kw) => (
                  <button type="button" key={kw} onClick={() => setQuery(kw)}>
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {searchResult.topics.length > 0 && (
                <section className="search-topic-section">
                  <h3 className="sub-title">相关专题</h3>
                  <div className="search-topic-list">
                    {searchResult.topics.map((t) => (
                      <button
                        type="button"
                        key={t.id}
                        className={`search-topic-row tone-${t.tone}`}
                        onClick={() => onOpenTopic(t.id, 'home')}
                      >
                        <span className="str-dot" />
                        <span className="str-main">
                          <strong>{t.title}</strong>
                          <em>{t.hook}</em>
                        </span>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {searchResult.products.length > 0 && (
                <section className="search-product-section">
                  <h3 className="sub-title">相关机会商品</h3>
                  <div className="plist">
                    {searchResult.products.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        topic={topicById[p.topicId]}
                        favorite={favorites.products.includes(p.id)}
                        submittedPrice={submitted[p.id] ?? null}
                        onToggleFavorite={onToggleFavorite}
                        onBid={onBid}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      ) : (
        <>
          <section className="home-topics">
            <div className="sec-head">
              <div className="sec-head-left">
                <h2>
                  <span className="sec-dot" />
                  为你匹配的专题
                </h2>
                <p>按你的偏好与机会热度排序</p>
              </div>
              <button type="button" className="sec-more" onClick={onOpenTopics}>
                全部专题
                <ChevronRight size={15} />
              </button>
            </div>

            <div className="topic-grid">
              {homeTopics.map((t) => (
                <TopicCard
                  key={t.id}
                  topic={t}
                  onOpen={(id) => onOpenTopic(id, 'home')}
                />
              ))}
            </div>
          </section>

          <section className="home-products">
            <div className="sec-head">
              <div className="sec-head-left">
                <h2>全部机会商品</h2>
                <p>按你的偏好与机会热度排序</p>
              </div>
            </div>

            <div className="chips-row" role="tablist" aria-label="机会商品排序">
              {sortChips.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={sort === c.id}
                  className={`chip-m ${sort === c.id ? 'is-active' : ''}`}
                  onClick={() => setSort(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="plist">
              {shownProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  topic={topicById[p.topicId]}
                  favorite={favorites.products.includes(p.id)}
                  submittedPrice={submitted[p.id] ?? null}
                  onToggleFavorite={onToggleFavorite}
                  onBid={onBid}
                />
              ))}
            </div>

            {sortedProducts.length > INITIAL_COUNT && (
              <button
                type="button"
                className="load-more"
                onClick={() => setExpanded((v) => !v)}
              >
                {expanded ? (
                  <>
                    收起
                    <ChevronUp size={16} />
                  </>
                ) : (
                  <>
                    查看全部 {sortedProducts.length} 件机会商品
                    <ChevronDown size={16} />
                  </>
                )}
              </button>
            )}

            <div className="list-footnote">演示样例数据 · 按你的偏好排序</div>
          </section>
        </>
      )}
    </div>
  );
}
