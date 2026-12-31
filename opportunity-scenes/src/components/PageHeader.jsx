import { useEffect, useRef, useState } from 'react';
import {
  Search,
  Star,
  Layers,
  FlaskConical,
  Sparkles,
  ArrowUpRight,
  Package,
  X,
} from 'lucide-react';
import { merchantList } from '../data/merchants';
import { FavoritesPanel } from './FavoritesPanel';

export function PageHeader({
  merchant,
  merchantId,
  onMerchantChange,
  view,
  onGoScenes,
  onLegacy,
  onOpenPool,
  searchQuery,
  setSearchQuery,
  searchResults,
  onPickSearchScene,
  onPickSearchProduct,
  favorites,
  favOpen,
  onToggleFav,
  onCloseFav,
  onOpenFavProduct,
  onOpenFavScene,
  onRemoveFavProduct,
  onRemoveFavScene,
}) {
  const [searchFocused, setSearchFocused] = useState(false);
  const favWrapRef = useRef(null);

  useEffect(() => {
    if (!favOpen) return undefined;
    function handleDown(e) {
      if (favWrapRef.current && !favWrapRef.current.contains(e.target)) {
        onCloseFav();
      }
    }
    document.addEventListener('mousedown', handleDown);
    return () => document.removeEventListener('mousedown', handleDown);
  }, [favOpen, onCloseFav]);

  const q = searchQuery.trim();
  const showPop = searchFocused && q.length > 0;
  const totalResults = searchResults.scenes.length + searchResults.products.length;
  const favCount = favorites.products.length + favorites.scenes.length;

  return (
    <header className="page-header">
      <div className="page-title-row">
        <div className="page-title-left">
          <h1>商机推荐</h1>
          {view !== 'legacy' && (
            <span className="title-chip">
              <Sparkles size={13} />
              AI 机会场景
            </span>
          )}
        </div>

        <div className="page-title-actions">
          {view !== 'legacy' && (
            <>
              <div
                className="search-wrap"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setSearchFocused(false);
                }}
              >
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  placeholder="搜索商品 / 品类 / 机会场景"
                  aria-label="搜索商品、品类或机会场景"
                />
                {q && (
                  <button
                    type="button"
                    className="search-clear"
                    aria-label="清空搜索"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchFocused(true);
                    }}
                  >
                    <X size={14} />
                  </button>
                )}

                {showPop && (
                  <div className="search-pop">
                    {totalResults === 0 ? (
                      <div className="search-empty">
                        <Search size={18} />
                        <span>没有找到与「{q}」相关的机会场景或商品</span>
                      </div>
                    ) : (
                      <>
                        {searchResults.scenes.length > 0 && (
                          <div className="search-group">
                            <div className="search-group-label">机会场景</div>
                            {searchResults.scenes.map((s) => (
                              <button
                                type="button"
                                key={s.id}
                                className="search-row"
                                onClick={() => {
                                  onPickSearchScene(s.id);
                                  setSearchFocused(false);
                                }}
                              >
                                <span className="search-row-icon tone-teal">
                                  <Layers size={14} />
                                </span>
                                <span className="search-row-text">
                                  <strong>{s.title}</strong>
                                  <em>{s.sub}</em>
                                </span>
                                <ArrowUpRight size={14} className="search-row-arrow" />
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.products.length > 0 && (
                          <div className="search-group">
                            <div className="search-group-label">商品</div>
                            {searchResults.products.map((p) => (
                              <button
                                type="button"
                                key={p.id}
                                className="search-row"
                                onClick={() => {
                                  onPickSearchProduct(p.id);
                                  setSearchFocused(false);
                                }}
                              >
                                <img src={p.image} alt="" className="search-row-thumb" />
                                <span className="search-row-text">
                                  <strong>{p.name}</strong>
                                  <em>{p.sub}</em>
                                </span>
                                <ArrowUpRight size={14} className="search-row-arrow" />
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="fav-wrap" ref={favWrapRef}>
                <button
                  type="button"
                  className={`btn btn-outline fav-trigger ${favOpen ? 'is-open' : ''}`}
                  aria-label="我的收藏"
                  onClick={onToggleFav}
                >
                  <Star size={15} />
                  <span>我的收藏</span>
                  {favCount > 0 && <span className="fav-badge">{favCount}</span>}
                </button>
                {favOpen && (
                  <FavoritesPanel
                    favorites={favorites}
                    onClose={onCloseFav}
                    onOpenProduct={onOpenFavProduct}
                    onOpenScene={onOpenFavScene}
                    onRemoveProduct={onRemoveFavProduct}
                    onRemoveScene={onRemoveFavScene}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {view === 'legacy' ? (
        <div className="demo-bar demo-bar-legacy">
          <div className="demo-left">
            <span className="demo-kicker">
              <FlaskConical size={14} />
              改造前 · 存量视图
            </span>
            <span className="legacy-note">
              所有商家看到同一套「推荐理由」与同一套货架 —— 平台意志输出
            </span>
          </div>
          <div className="demo-right">
            <button type="button" className="btn btn-primary btn-sm" onClick={onGoScenes}>
              切到场景视图（改造后）→
            </button>
          </div>
        </div>
      ) : (
        <div className="demo-bar">
          <div className="demo-left">
            <span className="demo-kicker">
              <FlaskConical size={14} />
              演示视角
            </span>
            <div className="merchant-tabs" role="tablist" aria-label="切换商家视角">
              {merchantList.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={m.id === merchantId}
                  className={`merchant-tab ${m.id === merchantId ? 'is-active' : ''}`}
                  onClick={() => onMerchantChange(m.id)}
                >
                  <span className={`m-avatar tone-${m.avatarTone}`}>{m.avatarText}</span>
                  <span className="m-name">{m.shortName}</span>
                  <span className={`m-type ${m.type === '企卖' ? 'is-qi' : 'is-ge'}`}>{m.type}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="demo-right">
            <button type="button" className="btn btn-dark btn-sm" onClick={() => onOpenPool('scenes')}>
              <Layers size={15} />
              池子透视
            </button>
            <div className="segmented" role="tablist" aria-label="视图切换">
              <button
                type="button"
                className={view !== 'legacy' ? 'is-active' : ''}
                onClick={onGoScenes}
              >
                场景视图
              </button>
              <button
                type="button"
                className={view === 'legacy' ? 'is-active' : ''}
                onClick={onLegacy}
              >
                改造前 · 存量
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
