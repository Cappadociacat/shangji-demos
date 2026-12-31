import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { PageHeader } from './components/PageHeader';
import { ScenesView } from './components/ScenesView';
import { SceneWorkbench } from './components/SceneWorkbench';
import { LegacyView } from './components/LegacyView';
import { PoolDrawer } from './components/PoolDrawer';
import { BidModal } from './components/BidModal';
import { Toast } from './components/Toast';
import { products } from './data/products';
import { scenes } from './data/scenes';
import { merchants } from './data/merchants';
import { rotate } from './lib/ui';

export default function App() {
  const [merchantId, setMerchantId] = useState('A');
  const merchant = merchants[merchantId];

  const [view, setView] = useState('scenes'); // scenes | workbench | legacy
  const [activeSceneId, setActiveSceneId] = useState(null);
  const [focusProductId, setFocusProductId] = useState(null);

  const [sceneOffset, setSceneOffset] = useState({ A: 0, B: 0, C: 0 });
  const [hiddenScenes, setHiddenScenes] = useState({ A: [], B: [], C: [] });
  const [feedback, setFeedback] = useState({ A: [], B: [], C: [] });

  const [favorites, setFavorites] = useState({ products: ['p_suitcase'], scenes: [] });
  const [favOpen, setFavOpen] = useState(false);

  const [selectedIds, setSelectedIds] = useState([]);
  const [submittedIds, setSubmittedIds] = useState([]);
  const [bidModal, setBidModal] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('scenes');
  const [drawerFocusScene, setDrawerFocusScene] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((text) => {
    setToast({ id: Date.now() + Math.random(), text });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (view === 'scenes') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (view === 'workbench' && !focusProductId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (view === 'legacy') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [view, activeSceneId, focusProductId]);

  const merchantSceneIds = useMemo(
    () => [...merchant.topScenes, ...merchant.moreScenes],
    [merchant]
  );

  const visibleSceneIds = useMemo(
    () => merchantSceneIds.filter((id) => !hiddenScenes[merchantId].includes(id)),
    [merchantSceneIds, hiddenScenes, merchantId]
  );

  const displayedSceneIds = useMemo(
    () => rotate(visibleSceneIds, sceneOffset[merchantId]).slice(0, 3),
    [visibleSceneIds, sceneOffset, merchantId]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { scenes: [], products: [] };
    const foundScenes = merchantSceneIds
      .filter((id) => {
        const s = scenes[id];
        if (!s) return false;
        const eligible = s.products.some((pid) => products[pid]?.eligible.includes(merchantId));
        if (!eligible) return false;
        return [s.title, s.hook, s.familyLabel, s.familyTag, ...s.provenance]
          .join(' ')
          .toLowerCase()
          .includes(q);
      })
      .map((id) => ({
        id,
        title: scenes[id].title,
        sub: `${scenes[id].familyLabel} · ${scenes[id].familyTag}`,
      }));

    const poolIds = new Set(merchantSceneIds.flatMap((id) => scenes[id]?.products || []));
    const foundProducts = Object.values(products)
      .filter(
        (p) =>
          p.eligible.includes(merchantId) &&
          poolIds.has(p.id) &&
          [p.name, p.category, p.audience, p.opportunity, p.feature, p.insight]
            .join(' ')
            .toLowerCase()
            .includes(q)
      )
      .slice(0, 6)
      .map((p) => ({
        id: p.id,
        name: p.name,
        image: p.image,
        sub: `${p.category} · ${p.opportunity}`,
      }));

    return { scenes: foundScenes, products: foundProducts };
  }, [searchQuery, merchantId, merchantSceneIds]);

  const openScene = useCallback(
    (sceneId, options = {}) => {
      setHiddenScenes((prev) => ({
        ...prev,
        [merchantId]: (prev[merchantId] || []).filter((id) => id !== sceneId),
      }));
      setActiveSceneId(sceneId);
      setFocusProductId(options.focusProductId || null);
      setSelectedIds([]);
      setView('workbench');
      setSearchQuery('');
      setFavOpen(false);
    },
    [merchantId]
  );

  const goScenes = useCallback(() => {
    setView('scenes');
    setActiveSceneId(null);
    setFocusProductId(null);
    setSelectedIds([]);
    setSearchQuery('');
    setFavOpen(false);
  }, []);

  const goLegacy = useCallback(() => {
    setView('legacy');
    setFavOpen(false);
    setSearchQuery('');
  }, []);

  const handleMerchantChange = useCallback(
    (id) => {
      if (id === merchantId) return;
      setMerchantId(id);
      setView('scenes');
      setActiveSceneId(null);
      setFocusProductId(null);
      setSelectedIds([]);
      setSearchQuery('');
      setFavOpen(false);
      showToast(`已切换到「${merchants[id].name}」视角 · 同一批机会池，重新生成场景`);
    },
    [merchantId, showToast]
  );

  const handleRefresh = useCallback(() => {
    setSceneOffset((prev) => ({ ...prev, [merchantId]: (prev[merchantId] || 0) + 1 }));
    showToast('已换一批：结合最新热度与你的画像重新生成');
  }, [merchantId, showToast]);

  const handleNotInterested = useCallback(
    (reason) => {
      const first = displayedSceneIds[0];
      if (!first) return;
      const title = scenes[first]?.title || '';
      setHiddenScenes((prev) => ({
        ...prev,
        [merchantId]: Array.from(new Set([...(prev[merchantId] || []), first])),
      }));
      setSceneOffset((prev) => ({ ...prev, [merchantId]: 0 }));
      setFeedback((prev) => ({
        ...prev,
        [merchantId]: [{ reason, sceneTitle: title }, ...(prev[merchantId] || [])].slice(0, 3),
      }));
      showToast(`已记录「${reason}」· 后续会减少这类场景`);
    },
    [displayedSceneIds, merchantId, showToast]
  );

  const handleSceneFeedback = useCallback(
    (sceneId, reason) => {
      const title = scenes[sceneId]?.title || '';
      setHiddenScenes((prev) => ({
        ...prev,
        [merchantId]: Array.from(new Set([...(prev[merchantId] || []), sceneId])),
      }));
      setSceneOffset((prev) => ({ ...prev, [merchantId]: 0 }));
      setFeedback((prev) => ({
        ...prev,
        [merchantId]: [{ reason, sceneTitle: title }, ...(prev[merchantId] || [])].slice(0, 3),
      }));
      setView('scenes');
      setActiveSceneId(null);
      setFocusProductId(null);
      setSelectedIds([]);
      showToast(`已记录「${reason}」· 这个场景已收起，场景集合已重新生成`);
    },
    [merchantId, showToast]
  );

  const openPool = useCallback((tab = 'scenes', focusScene = null) => {
    setDrawerTab(tab);
    setDrawerFocusScene(focusScene);
    setDrawerOpen(true);
    setFavOpen(false);
  }, []);

  const toggleFavoriteProduct = useCallback(
    (id) => {
      const had = favorites.products.includes(id);
      setFavorites((prev) => ({
        ...prev,
        products: had ? prev.products.filter((x) => x !== id) : [id, ...prev.products],
      }));
      showToast(had ? '已取消收藏商品' : '已收藏商品，可在右上角「我的收藏」查看');
    },
    [favorites.products, showToast]
  );

  const toggleFavoriteScene = useCallback(
    (id) => {
      const had = favorites.scenes.includes(id);
      setFavorites((prev) => ({
        ...prev,
        scenes: had ? prev.scenes.filter((x) => x !== id) : [id, ...prev.scenes],
      }));
      showToast(had ? '已取消收藏场景' : '已收藏场景，可在右上角「我的收藏」查看');
    },
    [favorites.scenes, showToast]
  );

  const handlePickSearchProduct = useCallback(
    (productId) => {
      const sceneId = merchantSceneIds.find((sid) => scenes[sid].products.includes(productId));
      if (!sceneId) {
        showToast('这个商品暂不在当前商家的可出价场景中');
        return;
      }
      openScene(sceneId, { focusProductId: productId });
    },
    [merchantSceneIds, openScene, showToast]
  );

  const handlePickSearchScene = useCallback(
    (sceneId) => {
      openScene(sceneId);
    },
    [openScene]
  );

  const handleOpenFavProduct = useCallback(
    (productId) => {
      setFavOpen(false);
      handlePickSearchProduct(productId);
    },
    [handlePickSearchProduct]
  );

  const handleOpenFavScene = useCallback(
    (sceneId) => {
      setFavOpen(false);
      openScene(sceneId);
    },
    [openScene]
  );

  const handleRemoveFavProduct = useCallback((id) => {
    setFavorites((prev) => ({ ...prev, products: prev.products.filter((x) => x !== id) }));
  }, []);

  const handleRemoveFavScene = useCallback((id) => {
    setFavorites((prev) => ({ ...prev, scenes: prev.scenes.filter((x) => x !== id) }));
  }, []);

  const toggleSelect = useCallback((id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const clearSelection = useCallback(() => setSelectedIds([]), []);

  const openBid = useCallback(
    (ids) => {
      const clean = ids.filter((id) => products[id] && !submittedIds.includes(id));
      if (clean.length === 0) {
        showToast('这些商品已提交过出价（演示）');
        return;
      }
      setBidModal({ ids: clean });
    },
    [submittedIds, showToast]
  );

  const confirmBid = useCallback(() => {
    if (!bidModal) return;
    const ids = bidModal.ids;
    setSubmittedIds((prev) => Array.from(new Set([...prev, ...ids])));
    setSelectedIds((prev) => prev.filter((id) => !ids.includes(id)));
    setBidModal(null);
    showToast(`已提交出价（演示）· 共 ${ids.length} 个商品`);
  }, [bidModal, showToast]);

  const handleLegacyEntry = useCallback(
    (item) => {
      if (item === '热卖商品') {
        goLegacy();
        showToast('已切到改造前的存量「热卖商品」视图');
      } else {
        showToast(`「${item}」是存量入口，保留在全部机会池中 · 演示版暂不展开`);
      }
    },
    [goLegacy, showToast]
  );

  const handleNavClick = useCallback(
    (label) => {
      showToast(`「${label}」为原后台入口 · 演示版仅开放「商机推荐」`);
    },
    [showToast]
  );

  const handleTopAction = useCallback(
    (text) => {
      showToast(text);
    },
    [showToast]
  );

  const activeScene = activeSceneId ? scenes[activeSceneId] : null;

  return (
    <AppShell merchant={merchant} onNavClick={handleNavClick} onTopAction={handleTopAction}>
      <div className="page-wrap">
        <PageHeader
          merchant={merchant}
          merchantId={merchantId}
          onMerchantChange={handleMerchantChange}
          view={view}
          onGoScenes={goScenes}
          onLegacy={goLegacy}
          onOpenPool={openPool}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchResults={searchResults}
          onPickSearchScene={handlePickSearchScene}
          onPickSearchProduct={handlePickSearchProduct}
          favorites={favorites}
          favOpen={favOpen}
          onToggleFav={() => setFavOpen((v) => !v)}
          onCloseFav={() => setFavOpen(false)}
          onOpenFavProduct={handleOpenFavProduct}
          onOpenFavScene={handleOpenFavScene}
          onRemoveFavProduct={handleRemoveFavProduct}
          onRemoveFavScene={handleRemoveFavScene}
        />

        {view === 'legacy' && (
          <LegacyView onGoScenes={goScenes} onToast={showToast} />
        )}

        {view !== 'legacy' && view === 'scenes' && (
          <ScenesView
            merchant={merchant}
            feedbacks={feedback[merchantId]}
            displayedSceneIds={displayedSceneIds}
            onOpenScene={openScene}
            onWhyScene={(id) => openPool('matrix', id)}
            onRefresh={handleRefresh}
            onNotInterested={handleNotInterested}
            onOpenPool={openPool}
            onLegacyEntry={handleLegacyEntry}
          />
        )}

        {view === 'workbench' && activeScene && (
          <SceneWorkbench
            scene={activeScene}
            merchant={merchant}
            meta={merchant.sceneMeta[activeScene.id]}
            onBack={goScenes}
            onOpenPool={openPool}
            products={products}
            favorites={favorites}
            onToggleFavoriteScene={toggleFavoriteScene}
            onToggleFavoriteProduct={toggleFavoriteProduct}
            onBid={(id) => openBid([id])}
            onBatchBid={(ids) => openBid(ids)}
            submittedIds={submittedIds}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onClearSelection={clearSelection}
            onSceneFeedback={handleSceneFeedback}
            focusProductId={focusProductId}
          />
        )}
      </div>

      <PoolDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        tab={drawerTab}
        onTabChange={setDrawerTab}
        merchant={merchant}
        focusScene={drawerFocusScene}
      />

      {bidModal && (
        <BidModal
          ids={bidModal.ids}
          products={products}
          onClose={() => setBidModal(null)}
          onConfirm={confirmBid}
        />
      )}

      <Toast toast={toast} />
    </AppShell>
  );
}
