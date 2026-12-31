import { useEffect } from 'react';
import {
  X,
  Layers,
  ArrowRight,
  Tag,
  Grid3X3,
  Trophy,
  Sparkles,
  Plus,
  TrendingUp,
  Trash2,
  Star,
  Info,
} from 'lucide-react';
import {
  lifecycle,
  dimensionFamilies,
  racing,
  matrixColumns,
  matrixRows,
  productTagPoolIds,
  evolutionLog,
} from '../data/pool';
import { products } from '../data/products';
import { scenes } from '../data/scenes';
import { familyTone, stageTone } from '../lib/ui';

const tabs = [
  { id: 'products', label: '商品标签池', icon: Tag },
  { id: 'scenes', label: '机会场景标签池', icon: Layers },
  { id: 'matrix', label: 'N×N 匹配', icon: Grid3X3 },
  { id: 'racing', label: '标签赛马', icon: Trophy },
];

function ProductPoolTab() {
  return (
    <div className="drawer-tab-body">
      <p className="drawer-lead">
        标签先打在商品上，用来把品<strong>理解透</strong>——不直接等于前台分类。前台只露出与当前场景最相关的 2–3 个标签。
      </p>

      <div className="pool-table-wrap">
        <table className="pool-table tag-table">
          <thead>
            <tr>
              <th>商品</th>
              <th>① 品类</th>
              <th>② 适用人群 / 场景</th>
              <th>③ 机会空间</th>
              <th>④ 新特性 / 特色</th>
            </tr>
          </thead>
          <tbody>
            {productTagPoolIds.map((id) => {
              const p = products[id];
              return (
                <tr key={id}>
                  <td>
                    <div className="tag-product-cell">
                      <img src={p.image} alt="" />
                      <span>{p.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="pool-tag">{p.category}</span>
                  </td>
                  <td>
                    <span className="pool-tag">{p.audience}</span>
                  </td>
                  <td>
                    <span className="pool-tag is-teal">{p.opportunity}</span>
                  </td>
                  <td>
                    <span className="pool-tag">{p.feature}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="drawer-tip">
        <Info size={14} />
        <span>
          同一商品可以同时挂上人群、节点、场景、痛点等多个标签；但<strong>标签不是商品分类方式</strong>，也不是筛选项本身——它只负责让模型理解「这个品是什么、适合谁、机会在哪」。
        </span>
      </div>
    </div>
  );
}

function ScenePoolTab() {
  return (
    <div className="drawer-tab-body">
      <div className="lifecycle-cards">
        <div className="lc-card">
          <span>上周存量</span>
          <strong>{lifecycle.totalBefore.toLocaleString()}</strong>
          <em>个场景标签</em>
        </div>
        <div className="lc-card is-add">
          <span>本周 AI 新增</span>
          <strong>+{lifecycle.added}</strong>
          <em>自创建 / 外网热度</em>
        </div>
        <div className="lc-card is-remove">
          <span>本周淘汰</span>
          <strong>−{lifecycle.removed}</strong>
          <em>连续 2 周垫底</em>
        </div>
        <div className="lc-card is-now">
          <span>当前标签池</span>
          <strong>{lifecycle.totalNow}</strong>
          <em>动态赛马中</em>
        </div>
      </div>

      <div className="family-list">
        {dimensionFamilies.map((fam) => {
          const tone = familyTone[fam.id] || 'teal';
          return (
            <div className="family-row" key={fam.id}>
              <div className="family-row-main">
                <div className="family-row-title">
                  <span className={`family-chip tone-${tone}`}>
                    <span className="family-dot" />
                    {fam.name}
                  </span>
                  <span className="stage-badge tone-slate">{fam.role}</span>
                </div>
                <p>{fam.description}</p>
              </div>
              <div className="family-row-tags">
                {fam.tags.map((t) => (
                  <span className="tag-stage" key={t.name}>
                    <span>{t.name}</span>
                    <em className={`stage-badge tone-${stageTone[t.stage] || 'slate'}`}>{t.stage}</em>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="evolution">
        <div className="drawer-subhead">
          <Sparkles size={14} />
          本周标签池进化日志
        </div>
        <div className="evolution-list">
          {evolutionLog.map((log) => (
            <div className="evolution-row" key={log.date + log.text}>
              <span className="evolution-date">{log.date}</span>
              <span
                className={`evolution-icon ${
                  log.type === 'add' ? 'is-add' : log.type === 'remove' ? 'is-remove' : 'is-up'
                }`}
              >
                {log.type === 'add' ? (
                  <Plus size={13} />
                ) : log.type === 'remove' ? (
                  <Trash2 size={13} />
                ) : (
                  <TrendingUp size={13} />
                )}
              </span>
              <span className="evolution-text">{log.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MatrixTab({ merchant, focusScene }) {
  const topSceneIds = merchant.topScenes;
  return (
    <div className="drawer-tab-body">
      <p className="drawer-lead">
        行 = 商品标签池，列 = 机会场景标签池。<strong>匹配分 = 品标签命中 × 商家画像加权 × 机会空间</strong>
        ；同一批池子，换商家后列权重改变，场景集合和标题随之改变。
      </p>

      <div className="matrix-wrap">
        <table className="matrix-table">
          <thead>
            <tr>
              <th className="matrix-corner">
                商品 <span>↓</span> / 场景 <span>→</span>
              </th>
              {matrixColumns.map((col) => {
                const isTop = topSceneIds.includes(col.id);
                return (
                  <th
                    key={col.id}
                    className={`${isTop ? 'is-top-col' : ''} ${focusScene === col.id ? 'is-focus' : ''}`}
                    title={scenes[col.id]?.title || col.label}
                  >
                    {isTop && <Star size={11} fill="currentColor" />}
                    {col.short}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {matrixRows.map((row) => {
              const p = products[row.productId];
              const maxScore = Math.max(...row.scores);
              return (
                <tr key={row.productId}>
                  <td>
                    <div className="matrix-product">
                      <img src={p.image} alt="" />
                      <span>{p.name.split(' ').slice(0, 2).join(' ')}</span>
                    </div>
                  </td>
                  {row.scores.map((score, i) => {
                    const col = matrixColumns[i];
                    const isTop = topSceneIds.includes(col.id);
                    const isMax = score === maxScore;
                    const level = score >= 0.85 ? 'is-high' : score >= 0.6 ? 'is-mid' : score >= 0.35 ? 'is-low' : '';
                    return (
                      <td
                        key={col.id}
                        className={`matrix-cell ${level} ${isTop ? 'is-top-col' : ''} ${
                          isMax ? 'is-row-max' : ''
                        } ${focusScene === col.id ? 'is-focus' : ''}`}
                      >
                        {Math.round(score * 100)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {focusScene && !matrixColumns.some((col) => col.id === focusScene) && (
        <div className="drawer-tip">
          <Info size={14} />
          <span>当前场景不在示意矩阵的 6 个节选列里；可以看下方「{merchant.name} 的加权 Top 3」了解它在当前商家下的权重。</span>
        </div>
      )}

      <div className="matrix-legend">
        <span>
          <i className="legend-box is-high" /> 高匹配
        </span>
        <span>
          <i className="legend-box is-mid" /> 中
        </span>
        <span>
          <i className="legend-box is-low" /> 低
        </span>
        <span>
          <Star size={11} fill="currentColor" /> 当前商家 Top 场景列
        </span>
        <span className="legend-note">示意矩阵 · 节选 6 个场景 × 8 个商品</span>
      </div>

      <div className="top3-box">
        <div className="drawer-subhead">
          <Sparkles size={14} />
          {merchant.name} 的加权 Top 3
        </div>
        <div className="top3-list">
          {merchant.topScenes.map((id, idx) => {
            const scene = scenes[id];
            const meta = merchant.sceneMeta[id];
            return (
              <div className="top3-row" key={id}>
                <span className="top3-index">0{idx + 1}</span>
                <div className="top3-main">
                  <strong>{scene?.title}</strong>
                  <div className="mini-bars">
                    <span>
                      <em>画像匹配</em>
                      <span className="mini-track">
                        <i style={{ width: `${meta?.match || 70}%` }} />
                      </span>
                      <b>{meta?.match || '—'}</b>
                    </span>
                    <span>
                      <em>机会空间</em>
                      <span className="mini-track">
                        <i style={{ width: `${meta?.space || 70}%` }} />
                      </span>
                      <b>{meta?.space || '—'}</b>
                    </span>
                    <span>
                      <em>预计效率</em>
                      <span className="mini-track">
                        <i style={{ width: `${meta?.efficiency || 70}%` }} />
                      </span>
                      <b>{meta?.efficiency || '—'}</b>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="top3-note">
          切换顶部商家视角，矩阵高亮与 Top 3 会跟着变化：A 运动鞋服偏「补货 / 同系列」，B 礼赠偏「送礼 / 低竞争」，C 冷启动偏「低门槛 / 低竞争」。
        </p>
      </div>
    </div>
  );
}

function RacingTab() {
  const maxConv = Math.max(...racing.map((r) => r.bidConv));
  const best = racing.reduce((a, b) => (b.bidConv > a.bidConv ? b : a));

  return (
    <div className="drawer-tab-body">
      <p className="drawer-lead">
        <strong>不默认存量标签最高效。</strong> 原汁原味机会维度作为基线保留，与新维度一起跑；按曝光 → 点击 → 出价转化 → 负反馈自动升降权，看谁跑得快。
      </p>

      <div className="racing-table-wrap">
        <table className="pool-table racing-table">
          <thead>
            <tr>
              <th>场景维度族</th>
              <th>角色</th>
              <th>曝光占比</th>
              <th>点击率</th>
              <th>出价转化</th>
              <th>不感兴趣</th>
              <th>状态</th>
            </tr>
          </thead>
          <tbody>
            {racing.map((r) => {
              const isBaseline = r.role === '存量基线';
              const isBest = r.id === best.id;
              return (
                <tr key={r.id} className={`${isBaseline ? 'is-baseline' : ''} ${isBest ? 'is-best' : ''}`}>
                  <td>
                    <span className="racing-name">
                      {r.name}
                      {isBaseline && <em className="mini-badge">基线</em>}
                      {isBest && <em className="mini-badge is-win">跑得最快</em>}
                    </span>
                  </td>
                  <td>{r.role}</td>
                  <td>
                    <div className="bar-cell">
                      <span className="bar-track">
                        <i style={{ width: `${(r.exposure / 46) * 100}%` }} />
                      </span>
                      <b>{r.exposure}%</b>
                    </div>
                  </td>
                  <td>{r.ctr}%</td>
                  <td>
                    <div className="bar-cell">
                      <span className="bar-track is-teal">
                        <i style={{ width: `${(r.bidConv / maxConv) * 100}%` }} />
                      </span>
                      <b>{r.bidConv}%</b>
                    </div>
                  </td>
                  <td>{r.negative}%</td>
                  <td>
                    <span className={`stage-badge tone-${stageTone[r.status] || 'slate'}`}>{r.status}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="racing-rules">
        <div className="drawer-subhead">
          <Trophy size={14} />
          赛马规则（演示设定）
        </div>
        <ol>
          <li>新标签默认进入探索池——<strong>默认它不是最高效的</strong>，引入新竞争看谁最高效。</li>
          <li>每周按曝光 → 点击 → 场景出价转化 → 不感兴趣率综合升降权，不搞一次性定终身。</li>
          <li>连续 2 周垫底的标签自动淘汰；AI 结合全网热度自创建新标签补位（1000 → 990）。</li>
          <li>原汁原味机会维度永远保留为基线，防止经验主义，也防止平台意志把别的维度挤掉。</li>
        </ol>
        <p className="drawer-footnote">以上为演示样例数据，不代表线上真实效果。</p>
      </div>
    </div>
  );
}

export function PoolDrawer({ open, onClose, tab, onTabChange, merchant, focusScene }) {
  useEffect(() => {
    if (!open) return undefined;
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-root">
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="pool-drawer" role="dialog" aria-modal="true" aria-label="池子透视">
        <div className="drawer-head">
          <div>
            <div className="drawer-kicker">
              <Layers size={14} />
              池子透视 · 给评审看的「机器内部」
            </div>
            <h2>机会是怎么被生成出来的</h2>
          </div>
          <div className="drawer-head-right">
            <span className={`drawer-merchant tone-${merchant.avatarTone}`}>
              <span>{merchant.avatarText}</span>
              {merchant.shortName} · {merchant.type}
            </span>
            <button type="button" className="icon-btn" aria-label="关闭池子透视" onClick={onClose}>
              <X size={17} />
            </button>
          </div>
        </div>

        <div className="drawer-flow">
          <div className="flow-step">
            <Tag size={14} />
            <div>
              <strong>商品标签池</strong>
              <span>理解品</span>
            </div>
          </div>
          <ArrowRight size={14} className="flow-arrow" />
          <div className="flow-step">
            <Layers size={14} />
            <div>
              <strong>机会场景标签池</strong>
              <span>组织商品</span>
            </div>
          </div>
          <ArrowRight size={14} className="flow-arrow" />
          <div className="flow-step">
            <Grid3X3 size={14} />
            <div>
              <strong>N×N 匹配</strong>
              <span>画像加权</span>
            </div>
          </div>
          <ArrowRight size={14} className="flow-arrow" />
          <div className="flow-step is-result">
            <Sparkles size={14} />
            <div>
              <strong>你的机会场景</strong>
              <span>Top 3 · AI 生成</span>
            </div>
          </div>
        </div>

        <div className="drawer-tabs" role="tablist" aria-label="池子透视分区">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`drawer-tab ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => onTabChange(t.id)}
              >
                <Icon size={14} />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="drawer-body">
          {tab === 'products' && <ProductPoolTab />}
          {tab === 'scenes' && <ScenePoolTab />}
          {tab === 'matrix' && <MatrixTab merchant={merchant} focusScene={focusScene} />}
          {tab === 'racing' && <RacingTab />}
        </div>
      </aside>
    </div>
  );
}
