import { useCallback, useEffect, useMemo, useState } from 'react';
import { HomeView } from './components/HomeView';
import { TopicGallery } from './components/TopicGallery';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { BidModal } from './components/BidModal';
import { TopicInsightModal } from './components/TopicInsightModal';
import { Toast } from './components/Toast';
import { hotTopicIds, productList, products, topicById } from './data/catalog';

const emptyFilters = { category: '', brand: '', channel: '' };

export default function App() {
  const [view, setView] = useState('home'); // home | topics
  const [query, setQuery] = useState('');

  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [pinnedTopicId, setPinnedTopicId] = useState(null);
  const [selectedReason, setSelectedReason] = useState(null);
  const [selectedBenefit, setSelectedBenefit] = useState(null);
  const [filters, setFilters] = useState(emptyFilters);

  const [favorites, setFavorites] = useState([]);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [submitted, setSubmitted] = useState({});
  const [bidProductId, setBidProductId] = useState(null);
  const [insightTopicId, setInsightTopicId] = useState(null);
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
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = productList.filter((product) => {
      const topic = topicById[product.topicId];

      if (selectedTopicId && product.topicId !== selectedTopicId) return false;
      if (selectedReason && product.reason !== selectedReason) return false;
      if (selectedBenefit && !product.benefits.includes(selectedBenefit)) return false;
      if (filters.category && product.category !== filters.category) return false;
      if (filters.brand && product.brand !== filters.brand) return false;
      if (filters.channel && product.channel !== filters.channel) return false;

      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.brand,
          product.reason,
          product.channel,
          ...product.benefits,
          ...product.tags.map((tag) => tag.label),
          ...product.evidence,
          topic?.title,
          topic?.description,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => a.rank - b.rank);
  }, [filters, query, selectedBenefit, selectedReason, selectedTopicId]);

  const handleInactiveTab = useCallback(
    (label) => {
      showToast(`本次 Demo 仅演示「机会商品」页，「${label}」暂未展开`);
    },
    [showToast]
  );

  const handleSelectTopic = useCallback(
    (topicId) => {
      const isHotTopic = hotTopicIds.includes(topicId);

      if (view === 'topics') {
        setView('home');
        setSelectedTopicId(topicId);
        if (!isHotTopic) setPinnedTopicId(topicId);
        setSelectedReason(null);
        setSelectedBenefit(null);
        setFilters(emptyFilters);
        setQuery('');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const next = selectedTopicId === topicId ? null : topicId;
      setSelectedTopicId(next);
      if (next) {
        if (!isHotTopic) setPinnedTopicId(topicId);
        setSelectedReason(null);
        setSelectedBenefit(null);
        setFilters(emptyFilters);
        setQuery('');
      }
    },
    [selectedTopicId, view]
  );

  const handleToggleReason = useCallback((reason) => {
    setSelectedReason((prev) => (prev === reason ? null : reason));
  }, []);

  const handleToggleBenefit = useCallback((benefit) => {
    setSelectedBenefit((prev) => (prev === benefit ? null : benefit));
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedReason(null);
    setSelectedBenefit(null);
    setFilters(emptyFilters);
  }, []);

  const handleOpenTopics = useCallback(() => {
    setView('topics');
  }, []);

  const handleBackFromTopics = useCallback(() => {
    setView('home');
  }, []);

  const handleToggleFavorite = useCallback(
    (productId) => {
      const product = products[productId];
      if (!product) return;
      const exists = favorites.includes(productId);
      setFavorites((prev) =>
        exists ? prev.filter((id) => id !== productId) : [productId, ...prev]
      );
      showToast(exists ? '已取消收藏' : `已收藏「${product.name}」`);
    },
    [favorites, showToast]
  );

  const handleRemoveFavorite = useCallback(
    (productId) => {
      setFavorites((prev) => prev.filter((id) => id !== productId));
      showToast('已取消收藏');
    },
    [showToast]
  );

  const handleOpenBid = useCallback((productId) => {
    if (!products[productId]) return;
    setBidProductId(productId);
  }, []);

  const handleConfirmBid = useCallback(
    (productId, price) => {
      const product = products[productId];
      const updating = submitted[productId] !== undefined;
      setSubmitted((prev) => ({ ...prev, [productId]: price }));
      setBidProductId(null);
      showToast(
        updating
          ? `已将「${product?.name || '商品'}」出价更新为 ¥${price}（演示）`
          : `已按 ¥${price} 提交「${product?.name || '商品'}」出价（演示）`
      );
    },
    [showToast, submitted]
  );

  const handleSearch = useCallback(() => {
    const q = query.trim();
    if (!q) {
      showToast('请输入关键词、商品名或专题');
      return;
    }
    if (filteredProducts.length === 0) {
      showToast(`没有找到与「${q}」匹配的商机商品`);
    } else {
      showToast(`已按「${q}」筛选出 ${filteredProducts.length} 个商机商品`);
    }
  }, [filteredProducts.length, query, showToast]);

  const handleCamera = useCallback(() => {
    showToast('拍照识图 / 扫码为演示占位');
  }, [showToast]);

  const bidProduct = bidProductId ? products[bidProductId] : null;
  const insightTopic = insightTopicId ? topicById[insightTopicId] : null;

  return (
    <div className="app-bg">
      <main className="page-shell">
        {view === 'home' ? (
          <HomeView
            onInactiveTabClick={handleInactiveTab}
            query={query}
            onQueryChange={setQuery}
            onSearch={handleSearch}
            onCamera={handleCamera}
            selectedTopicId={selectedTopicId}
            pinnedTopicId={pinnedTopicId}
            onSelectTopic={handleSelectTopic}
            selectedReason={selectedReason}
            onToggleReason={handleToggleReason}
            selectedBenefit={selectedBenefit}
            onToggleBenefit={handleToggleBenefit}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            onOpenTopics={handleOpenTopics}
            onOpenFavorites={() => setFavoritesOpen(true)}
            onOpenInsight={setInsightTopicId}
            products={filteredProducts}
            favorites={favorites}
            submitted={submitted}
            onToggleFavorite={handleToggleFavorite}
            onBid={handleOpenBid}
          />
        ) : (
          <TopicGallery
            onBack={handleBackFromTopics}
            onSelectTopic={handleSelectTopic}
            favorites={favorites}
            submitted={submitted}
            onToggleFavorite={handleToggleFavorite}
            onBid={handleOpenBid}
          />
        )}
      </main>

      <FavoritesDrawer
        open={favoritesOpen}
        favoriteIds={favorites}
        submitted={submitted}
        onClose={() => setFavoritesOpen(false)}
        onRemove={handleRemoveFavorite}
        onBid={handleOpenBid}
      />

      {bidProduct && (
        <BidModal
          key={bidProduct.id}
          product={bidProduct}
          submittedPrice={submitted[bidProduct.id] ?? null}
          onClose={() => setBidProductId(null)}
          onConfirm={handleConfirmBid}
        />
      )}

      {insightTopic && (
        <TopicInsightModal topic={insightTopic} onClose={() => setInsightTopicId(null)} />
      )}

      <Toast toast={toast} />
    </div>
  );
}
