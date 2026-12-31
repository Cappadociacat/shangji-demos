import { Sparkles, ArrowRight, ArrowUpRight, UserRound } from 'lucide-react';
import { familyTone } from '../lib/ui';

export function SceneCard({ scene, meta, merchantId, productMap, onOpen, onWhy, index = 0 }) {
  const eligibleProducts = scene.products
    .map((id) => productMap[id])
    .filter((p) => p && p.eligible.includes(merchantId));
  const count = eligibleProducts.length;
  const thumbs = eligibleProducts.slice(0, 3);
  const tone = familyTone[scene.family] || 'teal';
  const whyYou = meta?.whyYou || '基于你的商家画像与平台机会池匹配';

  return (
    <article
      className="scene-card"
      style={{ animationDelay: `${index * 70}ms` }}
      onClick={() => onOpen(scene.id)}
    >
      <div className="scene-card-top">
        <span className={`family-chip tone-${tone}`}>
          <span className="family-dot" />
          {scene.familyLabel} · {scene.familyTag}
        </span>
        <span className="ai-chip">
          <Sparkles size={12} />
          AI 生成
        </span>
        <button
          type="button"
          className="scene-why-link"
          onClick={(e) => {
            e.stopPropagation();
            onWhy(scene.id);
          }}
        >
          为什么是它
          <ArrowUpRight size={13} />
        </button>
      </div>

      <div className="scene-card-head">
        <h3>{scene.title}</h3>
        <p className="scene-hook">{scene.hook}</p>
      </div>

      <div className="scene-evidence">
        {scene.evidence.map((ev) => (
          <div className="ev-item" key={ev.label}>
            <span className={`ev-dot tone-${ev.tone}`} />
            <span className="ev-text">
              <b className={ev.tone === 'coral' ? 'is-coral' : ev.tone === 'teal' ? 'is-teal' : ''}>
                {ev.value}
              </b>{' '}
              {ev.label}
            </span>
          </div>
        ))}
      </div>

      <div className="scene-why">
        <UserRound size={14} />
        <div>
          <span className="scene-why-label">与你相关</span>
          <p>{whyYou}</p>
        </div>
      </div>

      <div className="scene-card-foot">
        <div className="scene-thumbs">
          <div className="thumb-stack">
            {thumbs.map((p) => (
              <img key={p.id} src={p.image} alt="" className="thumb-stack-img" />
            ))}
          </div>
          <span className="scene-count">
            {count} 个可出价商品
            {meta?.match ? <em> · 匹配 {meta.match}</em> : null}
          </span>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm scene-cta"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(scene.id);
          }}
        >
          看 {count} 个商品并出价
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
