import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Star,
  ThumbsDown,
  ChevronDown,
  UserRound,
  TrendingUp,
  Package,
  Sparkles,
  Check,
  ShoppingCart,
} from 'lucide-react';
import { familyTone, fmtInt, fmtMoney } from '../lib/ui';
import { feedbackReasons } from '../data/merchants';
import { ProductCard } from './ProductCard';

const filters = [
  { id: 'all', label: '全部' },
  { id: 'short', label: '缺货规格' },
  { id: 'history', label: '我出价过的' },
  { id: 'high', label: '高机会空间' },
];

export function SceneWorkbench({
  scene,
  merchant,
  meta,
  onBack,
  onOpenPool,
  products,
  favorites,
  onToggleFavoriteScene,
  onToggleFavoriteProduct,
  onBid,
  onBatchBid,
  submittedIds,
  selectedIds,
  onToggleSelect,
  onClearSelection,
  onSceneFeedback,
  focusProductId,
}) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('recommend');
  const [fbOpen, setFbOpen] = useState(false);
  const fbRef = useRef(null);

  useEffect(() => {
    setFilter('all');
    setSort('recommend');
    setFbOpen(false);
  }, [scene.id, merchant.id]);

  useEffect(() => {
    if (!fbOpen) return undefined;
    function handleDown(e) {
      if (fbRef.current && !fbRef.current.contains(e.target)) setFbOpen(false);
    }
    document.addEventListener('mousedown', handleDown);
    return () => document.removeEventListener('mousedown', handleDown);
  }, [fbOpen]);

  const eligible = useMemo(
    () =>
      scene.products
        .map((id) => products[id])
        .filter((p) => p && p.eligible.includes(merchant.id)),
    [scene, merchant.id, products]
  );

  const counts = useMemo(
    () => ({
      all: eligible.length,
      short: eligible.filter((p) => p.shortRestock).length,
      history: eligible.filter((p) => p.bidBy.includes(merchant.id)).length,
      high: eligible.filter((p) => p.opportunityScore >= 85).length,
    }),
    [eligible, merchant.id]
  );

  const totalSales = eligible.reduce((sum, p) => sum + p.business.estMonthlySales, 0);
  const totalRevenue = eligible.reduce((sum, p) => sum + p.business.estRevenue, 0);

  const list = useMemo(() => {
    let arr = eligible;
    if (filter === 'short') arr = arr.filter((p) => p.shortRestock);
    if (filter === 'history') arr = arr.filter((p) => p.bidBy.includes(merchant.id));
    if (filter === 'high') arr = arr.filter((p) => p.opportunityScore >= 85);
    const sorted = [...arr];
    if (sort === 'sales') sorted.sort((a, b) => b.business.estMonthlySales - a.business.estMonthlySales);
    else if (sort === 'revenue') sorted.sort((a, b) => b.business.estRevenue - a.business.estRevenue);
    else sorted.sort((a, b) => b.opportunityScore - a.opportunityScore);
    return sorted;
  }, [eligible, filter, sort, merchant.id]);

  const whyYou = meta?.whyYou || '基于你的商家画像与平台机会池匹配';
  const tone = familyTone[scene.family] || 'teal';
  const favScene = favorites.scenes.includes(scene.id);

  const selectedProducts = selectedIds
    .map((id) => products[id])
    .filter(Boolean);
  const selectedSales = selectedProducts.reduce((s, p) => s + p.business.estMonthlySales, 0);
  const selectedRevenue = selectedProducts.reduce((s, p) => s + p.business.estRevenue, 0);

  const handleFilter = (id) => {
    setFilter(id);
    onClearSelection();
  };

  return (
    <div className="workbench">
      <div className="wb-topline">
        <button type="button" className="back-link" onClick={onBack}>
          <ArrowLeft size={15} />
          返回机会场景
        </button>
        <span className="wb-crumb">
          机会场景 <span>/</span> {scene.title}
        </span>
        <span className="wb-for">
          {merchant.shortName} · {merchant.type}
        </span>
      </div>

      <section className="wb-hero">
        <div className="wb-hero-main">
          <div className="wb-chips">
            <span className={`family-chip tone-${tone}`}>
              <span className="family-dot" />
              {scene.familyLabel} · {scene.familyTag}
            </span>
            <span className="ai-chip">
              <Sparkles size={12} />
              AI 生成 · 来自场景池
            </span>
          </div>
          <h1>{scene.title}</h1>
          <p className="wb-hook">{scene.hook}</p>
          <div className="wb-provenance">
            <span className="wb-provenance-label">场景标签取了这些</span>
            {scene.provenance.map((tag) => (
              <span className="prov-chip" key={tag}>
                {tag}
              </span>
            ))}
            <button type="button" className="link-btn wb-pool-link" onClick={() => onOpenPool('matrix', scene.id)}>
              看它怎么被挑出来 →
            </button>
          </div>
        </div>

        <div className="wb-hero-actions">
          <button
            type="button"
            className={`btn btn-outline btn-sm ${favScene ? 'is-fav' : ''}`}
            onClick={() => onToggleFavoriteScene(scene.id)}
          >
            <Star size={15} fill={favScene ? 'currentColor' : 'none'} />
            {favScene ? '已收藏场景' : '收藏场景'}
          </button>
          <div className="fb-wrap" ref={fbRef}>
            <button
              type="button"
              className={`btn btn-ghost btn-sm ${fbOpen ? 'is-open' : ''}`}
              onClick={() => setFbOpen((v) => !v)}
            >
              <ThumbsDown size={14} />
              场景不感兴趣
              <ChevronDown size={13} />
            </button>
            {fbOpen && (
              <div className="fb-menu fb-menu-right" role="menu">
                <div className="fb-menu-title">告诉我不感兴趣的原因</div>
                {feedbackReasons.map((r) => (
                  <button
                    type="button"
                    role="menuitem"
                    key={r}
                    className="fb-menu-item"
                    onClick={() => {
                      setFbOpen(false);
                      onSceneFeedback(scene.id, r);
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wb-brief" aria-label="场景说明">
        <div className="brief-item">
          <span className="brief-icon tone-teal">
            <UserRound size={16} />
          </span>
          <div className="brief-text">
            <em>为什么给你</em>
            <p>{whyYou}</p>
            {meta?.match ? (
              <span className="brief-note">画像匹配度 {meta.match} · 机会空间 {meta.space}</span>
            ) : null}
          </div>
        </div>

        <div className="brief-item">
          <span className="brief-icon tone-coral">
            <TrendingUp size={16} />
          </span>
          <div className="brief-text">
            <em>为什么现在</em>
            <p>{scene.evidence.slice(0, 3).map((e) => `${e.value}${e.label}`).join(' · ')}</p>
            <span className="brief-note">{scene.verdict}</span>
          </div>
        </div>

        <div className="brief-item">
          <span className="brief-icon tone-blue">
            <Package size={16} />
          </span>
          <div className="brief-text">
            <em>你能接什么</em>
            <p>
              {eligible.length} 个可出价商品 · 竞争度 低 · 预计月销 {fmtInt(totalSales)} 件 · 预计收入 ¥
              {fmtMoney(totalRevenue)}
            </p>
            <span className="brief-note">
              {merchant.type === '企卖' ? '支持批量出价，自动带出历史出价参考' : '单件出价即可，无需品牌资质'}
            </span>
          </div>
        </div>
      </section>

      <div className="wb-toolbar">
        <div className="filter-chips" role="tablist" aria-label="商品筛选">
          {filters.map((f) => {
            const disabled = counts[f.id] === 0;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`filter-chip ${filter === f.id ? 'is-active' : ''}`}
                disabled={disabled}
                title={disabled ? '当前场景暂无符合条件的商品' : undefined}
                onClick={() => handleFilter(f.id)}
              >
                {f.label}
                <span>{counts[f.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="wb-toolbar-right">
          <label className="sort-select">
            <span>排序</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="商品排序">
              <option value="recommend">为你的推荐排序</option>
              <option value="sales">预计月销</option>
              <option value="revenue">预计收入</option>
            </select>
            <ChevronDown size={14} />
          </label>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            disabled={selectedIds.length === 0}
            title={selectedIds.length === 0 ? '先勾选商品，再批量出价' : '批量出价'}
            onClick={() => onBatchBid(selectedIds)}
          >
            <ShoppingCart size={14} />
            批量出价{selectedIds.length > 0 ? ` (${selectedIds.length})` : ''}
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <Package size={24} />
          </div>
          <strong>这个筛选下暂时没有商品</strong>
          <span>换一个筛选条件，或看全部商品。</span>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => handleFilter('all')}>
            查看全部商品
          </button>
        </div>
      ) : (
        <div className="product-grid">
          {list.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              merchantId={merchant.id}
              selectable
              selected={selectedIds.includes(p.id)}
              onToggleSelect={onToggleSelect}
              submitted={submittedIds.includes(p.id)}
              onBid={onBid}
              favorite={favorites.products.includes(p.id)}
              onToggleFavorite={onToggleFavoriteProduct}
              focusProductId={focusProductId}
            />
          ))}
        </div>
      )}

      <div className="wb-footnote">
        <Check size={13} />
        商品已按可出价资质过滤 · 排序：画像匹配度 → 机会空间 → 预计收益 · 演示样例数据
      </div>

      {selectedIds.length > 0 && (
        <div className="bulk-bar">
          <div className="bulk-info">
            <span className="bulk-count">已选 {selectedIds.length} 个商品</span>
            <span className="bulk-summary">
              预计月销 {fmtInt(selectedSales)} 件 · 预计收入 ¥{fmtMoney(selectedRevenue)}
            </span>
            <button type="button" className="link-btn" onClick={onClearSelection}>
              清空
            </button>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onBatchBid(selectedIds)}
          >
            <ShoppingCart size={15} />
            按场景批量出价
          </button>
        </div>
      )}
    </div>
  );
}
