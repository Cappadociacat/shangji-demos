import { useEffect, useRef, useState } from 'react';
import {
  RefreshCw,
  ThumbsDown,
  ChevronDown,
  Sparkles,
  ArrowUpRight,
  Layers,
  ArrowRight,
  TrendingUp,
  Clock3,
} from 'lucide-react';
import { familyTone, stageTone } from '../lib/ui';
import { feedbackReasons } from '../data/merchants';
import { dimensionFamilies, lifecycle } from '../data/pool';
import { products } from '../data/products';
import { scenes } from '../data/scenes';
import { ProfileBand } from './ProfileBand';
import { SceneCard } from './SceneCard';

const legacyEntries = ['品类规划', '高搜词', '热卖商品', '上新打榜赛', '市场榜单', '货单匹配'];

export function ScenesView({
  merchant,
  feedbacks,
  displayedSceneIds,
  onOpenScene,
  onWhyScene,
  onRefresh,
  onNotInterested,
  onOpenPool,
  onLegacyEntry,
}) {
  const [fbOpen, setFbOpen] = useState(false);
  const fbRef = useRef(null);

  useEffect(() => {
    if (!fbOpen) return undefined;
    function handleDown(e) {
      if (fbRef.current && !fbRef.current.contains(e.target)) setFbOpen(false);
    }
    document.addEventListener('mousedown', handleDown);
    return () => document.removeEventListener('mousedown', handleDown);
  }, [fbOpen]);

  const count = displayedSceneIds.length;
  const sortedFamilies = dimensionFamilies;

  return (
    <>
      <ProfileBand merchant={merchant} feedbacks={feedbacks} />

      <section className="scenes-section" aria-label="机会场景">
        <div className="section-head">
          <div className="section-head-text">
            <div className="section-eyebrow">
              <Sparkles size={14} />
              本周为你生成
            </div>
            <h2>
              {count} 个机会场景
              <span className="section-sub">
                AI 结合你的画像与平台机会池实时重组 · 每次「换一批」都会变化
              </span>
            </h2>
          </div>
          <div className="section-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={onRefresh}>
              <RefreshCw size={14} />
              换一批
            </button>
            <div className="fb-wrap" ref={fbRef}>
              <button
                type="button"
                className={`btn btn-ghost btn-sm ${fbOpen ? 'is-open' : ''}`}
                onClick={() => setFbOpen((v) => !v)}
              >
                <ThumbsDown size={14} />
                都不是我想要的
                <ChevronDown size={13} />
              </button>
              {fbOpen && (
                <div className="fb-menu" role="menu">
                  <div className="fb-menu-title">哪个地方不对？点一个，我会记住</div>
                  {feedbackReasons.map((r) => (
                    <button
                      type="button"
                      role="menuitem"
                      key={r}
                      className="fb-menu-item"
                      onClick={() => {
                        onNotInterested(r);
                        setFbOpen(false);
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="scenes-grid">
          {displayedSceneIds.map((id, index) => {
            const scene = scenes[id];
            if (!scene) return null;
            return (
              <SceneCard
                key={`${merchant.id}-${id}-${index}`}
                scene={scene}
                meta={merchant.sceneMeta[id]}
                merchantId={merchant.id}
                productMap={products}
                index={index}
                onOpen={onOpenScene}
                onWhy={onWhyScene}
              />
            );
          })}
        </div>

        <div className="why-strip">
          <div className="why-strip-left">
            <span className="why-strip-icon">
              <Sparkles size={14} />
            </span>
            <div>
              <strong>为什么是这几个？</strong>
              <span>
                排序依据：商家画像匹配度 × 机会空间 × 预计收益。场景 title 由 AI 从场景池生成，不是平台固定分类。
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onOpenPool('matrix')}
          >
            查看 N×N 匹配过程
            <ArrowUpRight size={14} />
          </button>
        </div>
      </section>

      <section className="pool-section" aria-label="全部机会池">
        <div className="section-head pool-section-head">
          <div className="section-head-text">
            <div className="section-eyebrow">
              <Layers size={14} />
              全部机会池
            </div>
            <h2>
              两个池子，一套交叉匹配
              <span className="section-sub">
                商品标签池负责「理解品」，机会场景标签池负责「组织商品」；按商家画像加权后，只露出上面的 Top 场景
              </span>
            </h2>
          </div>
          <div className="section-actions">
            <button type="button" className="btn btn-dark btn-sm" onClick={() => onOpenPool('scenes')}>
              <Layers size={14} />
              打开池子透视
            </button>
          </div>
        </div>

        <div className="pool-grid">
          {sortedFamilies.map((fam) => {
            const tone = familyTone[fam.id] || 'teal';
            let roleTone = '参赛';
            if (fam.role.includes('存量')) roleTone = '基线';
            else if (fam.role.includes('AI 实验')) roleTone = 'AI 实验';
            else if (fam.role.includes('待接入')) roleTone = '待接入';
            else if (fam.role.includes('升温')) roleTone = '升温';
            else if (fam.role.includes('实验')) roleTone = '实验';
            return (
              <button
                type="button"
                className="pool-tile"
                key={fam.id}
                onClick={() => onOpenPool('scenes')}
              >
                <div className="pool-tile-head">
                  <span className={`pool-tile-icon tone-${tone}`}>
                    <span className="family-dot" />
                  </span>
                  <strong>{fam.name}</strong>
                  <span className={`stage-badge tone-${roleTone}`}>{fam.role}</span>
                </div>
                <p className="pool-tile-desc">{fam.description}</p>
                <div className="pool-tile-tags">
                  {fam.tags.slice(0, 3).map((t) => (
                    <span className="pool-tag" key={t.name}>
                      {t.name}
                    </span>
                  ))}
                  {fam.tags.length > 3 && <span className="pool-tag is-more">+{fam.tags.length - 3}</span>}
                </div>
              </button>
            );
          })}

          <button type="button" className="pool-tile pool-tile-lifecycle" onClick={() => onOpenPool('scenes')}>
            <div className="pool-tile-head">
              <span className="pool-tile-icon tone-violet">
                <TrendingUp size={14} />
              </span>
              <strong>标签池动态</strong>
              <span className="stage-badge tone-violet">AI 自进化</span>
            </div>
            <div className="lifecycle-inline">
              <div className="lc-num">
                <span>{lifecycle.totalBefore.toLocaleString()}</span>
                <ArrowRight size={14} />
                <strong>{lifecycle.totalNow}</strong>
              </div>
              <div className="lc-deltas">
                <span className="lc-add">+{lifecycle.added} 新增</span>
                <span className="lc-remove">−{lifecycle.removed} 淘汰</span>
                <span className="lc-note">
                  <Clock3 size={12} /> 本周
                </span>
              </div>
            </div>
            <p className="pool-tile-desc">
              默认谁都不是最高效的：新标签进探索池，按曝光 / 点击 / 出价转化 / 负反馈赛马，连续垫底就淘汰。
            </p>
          </button>
        </div>

        <div className="legacy-entries">
          <span className="legacy-entries-label">存量入口（保留在池子里，不丢）</span>
          <div className="legacy-entry-list">
            {legacyEntries.map((item) => (
              <button
                type="button"
                key={item}
                className={`legacy-entry ${item === '热卖商品' ? 'is-primary' : ''}`}
                onClick={() => onLegacyEntry(item)}
              >
                {item}
                {item === '热卖商品' && <ArrowUpRight size={12} />}
              </button>
            ))}
          </div>
          <span className="demo-footnote">演示数据为样例，不代表线上真实数据</span>
        </div>
      </section>
    </>
  );
}
