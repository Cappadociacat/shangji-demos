import { useCallback, useEffect, useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { TopicsScreen } from './components/TopicsScreen';
import { TopicDetail } from './components/TopicDetail';
import { BidSheet, BidsSheet } from './components/Sheets';
import { Toast } from './components/Toast';
import { products, topicById } from './data/catalog';

export default function App() {
  const [screen, setScreen] = useState('home'); // home | topics | topic
  const [activeTopicId, setActiveTopicId] = useState(null);
  const [topicFrom, setTopicFrom] = useState('home');
  const [query, setQuery] = useState('');

  const [favorites, setFavorites] = useState({ products: ['p_aj1'], topics: [] });
  const [submitted, setSubmitted] = useState({});
  const [sheet, setSheet] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((text) => {
    setToast({ id: Date.now() + Math.random(), text });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen, activeTopicId]);

  const openTopic = useCallback((topicId, from = 'home') => {
    setActiveTopicId(topicId);
    setTopicFrom(from);
    setScreen('topic');
    setQuery('');
  }, []);

  const backFromTopic = useCallback(() => {
    setScreen(topicFrom === 'topics' ? 'topics' : 'home');
    setActiveTopicId(null);
  }, [topicFrom]);

  const toggleFavoriteProduct = useCallback((id) => {
    setFavorites((prev) => {
      const on = prev.products.includes(id);
      return {
        ...prev,
        products: on ? prev.products.filter((x) => x !== id) : [id, ...prev.products],
      };
    });
  }, []);

  const toggleFavoriteTopic = useCallback(
    (id) => {
      const on = favorites.topics.includes(id);
      setFavorites((prev) => ({
        ...prev,
        topics: on ? prev.topics.filter((x) => x !== id) : [id, ...prev.topics],
      }));
      showToast(on ? '已取消收藏专题' : '已收藏专题');
    },
    [favorites.topics, showToast]
  );

  const openBid = useCallback((productId) => {
    if (!products[productId]) return;
    setSheet({ type: 'bid', productId });
  }, []);

  const confirmBid = useCallback(
    (productId, price) => {
      setSubmitted((prev) => ({ ...prev, [productId]: price }));
      setSheet(null);
      showToast(`已按 ¥${price} 提交出价（演示）`);
    },
    [showToast]
  );

  const closeSheet = useCallback(() => setSheet(null), []);

  const bidProduct = sheet?.type === 'bid' ? products[sheet.productId] : null;
  const bidTopic = bidProduct ? topicById[bidProduct.topicId] : null;

  return (
    <div className="app-stage">
      <div className="phone-app">
        {screen === 'home' && (
          <HomeScreen
            query={query}
            setQuery={setQuery}
            favorites={favorites}
            submitted={submitted}
            onToggleFavorite={toggleFavoriteProduct}
            onBid={openBid}
            onOpenTopic={openTopic}
            onOpenTopics={() => {
              setQuery('');
              setScreen('topics');
            }}
            onOpenBids={() => setSheet({ type: 'bids' })}
            onToast={showToast}
          />
        )}

        {screen === 'topics' && (
          <TopicsScreen
            onBack={() => setScreen('home')}
            onOpenTopic={openTopic}
            submitted={submitted}
            onBid={openBid}
          />
        )}

        {screen === 'topic' && activeTopicId && (
          <TopicDetail
            topicId={activeTopicId}
            favorites={favorites}
            submitted={submitted}
            onBack={backFromTopic}
            onToggleFavoriteTopic={toggleFavoriteTopic}
            onToggleFavorite={toggleFavoriteProduct}
            onBid={openBid}
          />
        )}

        {sheet?.type === 'bid' && bidProduct && (
          <BidSheet
            key={bidProduct.id}
            product={bidProduct}
            topic={bidTopic}
            submittedPrice={submitted[bidProduct.id] ?? null}
            onClose={closeSheet}
            onConfirm={confirmBid}
          />
        )}

        {sheet?.type === 'bids' && (
          <BidsSheet
            submitted={submitted}
            products={products}
            topicsById={topicById}
            onClose={closeSheet}
            onEdit={(productId) => setSheet({ type: 'bid', productId })}
          />
        )}

        <Toast toast={toast} />
      </div>
    </div>
  );
}
