import {
  Camera,
  ChevronDown,
  ChevronRight,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  benefitOptions,
  brandOptions,
  categoryOptions,
  channelOptions,
  hotTopics,
  reasonOptions,
  topicById,
} from '../data/catalog';
import { ProductCard } from './ProductCard';
import { TopicBanner } from './TopicBanner';

const tabs = ['品类规划', '趋势上新', '机会商品'];

export function HomeView({
  onInactiveTabClick,
  query,
  onQueryChange,
  onSearch,
  onCamera,
  selectedTopicId,
  pinnedTopicId,
  onSelectTopic,
  selectedReason,
  onToggleReason,
  selectedBenefit,
  onToggleBenefit,
  filters,
  onFilterChange,
  onResetFilters,
  onOpenTopics,
  onOpenFavorites,
  onOpenInsight,
  products,
  favorites,
  submitted,
  onToggleFavorite,
  onBid,
}) {
  const activeTopic = selectedTopicId ? topicById[selectedTopicId] : null;
  const pinnedTopic =
    pinnedTopicId && !hotTopics.some((topic) => topic.id === pinnedTopicId)
      ? topicById[pinnedTopicId]
      : null;
  const topicChips = pinnedTopic ? [pinnedTopic, ...hotTopics] : hotTopics;
  const hasActiveFilters = Boolean(
    selectedReason ||
      selectedBenefit ||
      filters.category ||
      filters.brand ||
      filters.channel
  );

  return (
    <div className="home-view">
      <header className="page-head">
        <h1>商机推荐</h1>
        <div className="head-actions">
          <form
            className="search-box"
            onSubmit={(event) => {
              event.preventDefault();
              onSearch();
            }}
          >
            <Search size={14} strokeWidth={2} className="search-leading" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="请输入关键词/商品货号/SPU"
              aria-label="搜索关键词、商品货号或 SPU"
            />
            {query && (
              <button
                type="button"
                className="search-clear"
                aria-label="清空搜索"
                onClick={() => onQueryChange('')}
              >
                <X size={12} strokeWidth={2.2} />
              </button>
            )}
            <button
              type="button"
              className="search-camera"
              aria-label="拍照识图"
              title="拍照识图 / 扫码"
              onClick={onCamera}
            >
              <Camera size={15} strokeWidth={1.8} />
            </button>
          </form>
          <button type="button" className="search-btn" onClick={onSearch}>
            搜索
          </button>
          <button type="button" className="favorites-btn" onClick={onOpenFavorites}>
            <Star size={14} strokeWidth={1.8} />
            <span>我的收藏</span>
            {favorites.length > 0 && <b className="favorites-count">{favorites.length}</b>}
          </button>
        </div>
      </header>

      <nav className="tabs" role="tablist" aria-label="商机推荐模块">
        {tabs.map((tab) => {
          const active = tab === '机会商品';
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              className={`tab-btn ${active ? 'is-active' : ''}`}
              onClick={() => !active && onInactiveTabClick?.(tab)}
            >
              {tab}
            </button>
          );
        })}
      </nav>

      <div className="filters">
        <div className="filter-row topic-row">
          <span className="filter-label">热门专题</span>
          <div className="chip-list">
            {topicChips.map((topic) => {
              const selected = selectedTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  className={`filter-chip topic-chip tone-${topic.tone} ${selected ? 'is-selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => onSelectTopic(topic.id)}
                >
                  <span className="chip-dot" aria-hidden="true" />
                  {topic.title}
                </button>
              );
            })}
          </div>
          <button type="button" className="more-topics" onClick={onOpenTopics}>
            更多热门专题
            <ChevronRight size={14} strokeWidth={2} />
          </button>
        </div>

        <div className="filter-row reason-row">
          <div className="filter-group">
            <span className="filter-label">推荐理由</span>
            <div className="chip-list">
              {reasonOptions.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  className={`filter-chip ${selectedReason === reason ? 'is-selected' : ''}`}
                  aria-pressed={selectedReason === reason}
                  onClick={() => onToggleReason(reason)}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          <span className="filter-divider" aria-hidden="true" />

          <div className="filter-group">
            <span className="filter-label">权益</span>
            <div className="chip-list">
              {benefitOptions.map((benefit) => (
                <button
                  key={benefit}
                  type="button"
                  className={`filter-chip benefit-chip ${selectedBenefit === benefit ? 'is-selected' : ''}`}
                  aria-pressed={selectedBenefit === benefit}
                  onClick={() => onToggleBenefit(benefit)}
                >
                  {benefit}
                </button>
              ))}
            </div>
          </div>

          <div className="select-group">
            {hasActiveFilters && (
              <button type="button" className="reset-filters" onClick={onResetFilters}>
                重置
              </button>
            )}

            <label className={`select-pill ${filters.category ? 'is-active' : ''}`}>
              <span className="sr-only">类目筛选</span>
              <select
                value={filters.category}
                onChange={(event) => onFilterChange('category', event.target.value)}
              >
                <option value="">类目筛选</option>
                {categoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} strokeWidth={1.9} />
            </label>

            <label className={`select-pill ${filters.brand ? 'is-active' : ''}`}>
              <span className="sr-only">品牌筛选</span>
              <select
                value={filters.brand}
                onChange={(event) => onFilterChange('brand', event.target.value)}
              >
                <option value="">品牌筛选</option>
                {brandOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} strokeWidth={1.9} />
            </label>

            <label className={`select-pill ${filters.channel ? 'is-active' : ''}`}>
              <span className="sr-only">出价渠道</span>
              <select
                value={filters.channel}
                onChange={(event) => onFilterChange('channel', event.target.value)}
              >
                <option value="">出价渠道</option>
                {channelOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown size={13} strokeWidth={1.9} />
            </label>
          </div>
        </div>
      </div>

      {activeTopic && <TopicBanner topic={activeTopic} onOpenInsight={onOpenInsight} />}

      {query.trim() && (
        <div className="search-result-bar">
          <span>
            搜索「<b>{query.trim()}</b>」找到 <b>{products.length}</b> 个商机商品
          </span>
          <button type="button" onClick={() => onQueryChange('')}>
            清除搜索
          </button>
        </div>
      )}

      {products.length > 0 ? (
        <div className="product-grid" aria-live="polite">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              topic={topicById[product.topicId]}
              favorite={favorites.includes(product.id)}
              submittedPrice={submitted[product.id] ?? null}
              onToggleFavorite={onToggleFavorite}
              onBid={onBid}
              onOpenTopic={onSelectTopic}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <Search size={22} strokeWidth={1.7} />
          </span>
          <strong>没有找到匹配的商机商品</strong>
          <p>试试换个关键词，或清空当前筛选条件。</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onQueryChange('');
              onResetFilters();
            }}
          >
            清空筛选
          </button>
        </div>
      )}
    </div>
  );
}
