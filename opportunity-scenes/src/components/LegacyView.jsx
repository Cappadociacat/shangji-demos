import { Star, TrendingUp } from 'lucide-react';
import { products } from '../data/products';
import { fmtInt, fmtMoney } from '../lib/ui';

const legacyIds = ['p_suitcase', 'p_tee_black', 'p_hoodie_white', 'p_af1', 'p_tee_hand', 'p_plush'];
const legacyReasons = ['热销但供给紧缺', '销量增速快', '用户高需求', '换季高热', '当季爆款'];

export function LegacyView({ onGoScenes, onToast }) {
  return (
    <div className="legacy-view">
      <div className="legacy-panel">
        <div className="legacy-tabs-row">
          <div className="legacy-tabs">
            <span>品类规划</span>
            <span>高搜词</span>
            <span className="is-active">热卖商品</span>
          </div>
          <button
            type="button"
            className="legacy-promo"
            onClick={() => onToast('「上新打榜赛」为存量活动入口，演示版不展开')}
          >
            <TrendingUp size={15} />
            <span>
              <strong>上新打榜赛</strong> 铺货新类目爆品，最高赢取 <b>¥5,000</b> 激励
            </span>
            <em>立即查看</em>
          </button>
        </div>

        <div className="legacy-sort-row">
          <div className="legacy-sort">
            <button type="button" className="is-active" onClick={() => onToast('改造前：按平台综合排序，所有商家一致')}>
              综合排序
            </button>
            <button type="button" onClick={() => onToast('改造前：按平台销量排序，所有商家一致')}>
              平台销量排序
            </button>
          </div>
          <div className="legacy-sort-actions">
            <button
              type="button"
              className="legacy-btn is-ghost"
              onClick={() => onToast('「导出」为存量功能示意')}
            >
              导出
            </button>
            <button
              type="button"
              className="legacy-btn is-primary"
              onClick={() => onToast('「批量出价」为存量功能示意，请切回场景视图体验')}
            >
              批量出价
            </button>
          </div>
        </div>

        <div className="legacy-filter-row">
          <span className="legacy-filter-label">常用筛选</span>
          <span className="legacy-select">全部类目</span>
          <span className="legacy-select">全部品牌</span>
          <span className="legacy-check">
            <i /> 仅看可出价
          </span>
          <span className="legacy-check">
            <i /> 仅看历史出价
          </span>
        </div>

        <div className="legacy-reason-row">
          <strong>推荐理由</strong>
          {legacyReasons.map((r, i) => (
            <span className={`legacy-reason ${i === 0 ? 'is-active' : ''}`} key={r}>
              {r}
            </span>
          ))}
          <span className="legacy-reason-sep" />
          <span className="legacy-reason is-benefit">权益</span>
          <span className="legacy-reason is-benefit">限时费率</span>
        </div>

        <div className="legacy-grid">
          {legacyIds.map((id) => {
            const p = products[id];
            const parts = p.insight.split(' · ');
            const red = parts[0];
            const gray = parts.slice(1).join(' ｜ ');
            return (
              <article className="legacy-card" key={id}>
                <div className="legacy-card-img">
                  <img src={p.image} alt={p.name} />
                </div>
                <div className="legacy-card-body">
                  <h3>{p.name}</h3>
                  <div className="legacy-tags">
                    {p.oldTags.map((t) => (
                      <span key={t} className={t === '限时费率' ? 'is-benefit' : ''}>
                        {t}
                      </span>
                    ))}
                    <span className="is-more">+2</span>
                  </div>
                  <div className="legacy-red">{red}</div>
                  {gray && <div className="legacy-gray">{gray}</div>}
                  <div className="legacy-foot">
                    <div className="legacy-prices">
                      <span>
                        平台最低价 <b>¥{fmtMoney(p.business.platformLowest)}</b>
                      </span>
                      <span>
                        预计收入 <b>¥{fmtMoney(p.business.estRevenue)}</b>
                      </span>
                      <span>
                        平台月销量 <b>{fmtInt(p.business.platformMonthlySales)}</b>
                      </span>
                    </div>
                    <div className="legacy-card-actions">
                      <button type="button" className="legacy-star" aria-label="收藏（存量示意）">
                        <Star size={15} />
                      </button>
                      <button
                        type="button"
                        className="legacy-bid-btn"
                        onClick={() => onToast('这是改造前的存量示意，切到「场景视图」后可体验出价')}
                      >
                        去出价
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="legacy-footnote">
        改造前示意图：复刻线上「热卖商品」列表形态（3 tab / 16 页面的功能堆砌基调），用于与 AI 机会场景视图对照。
      </div>
    </div>
  );
}
