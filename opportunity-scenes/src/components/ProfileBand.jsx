import { Sparkles, ThumbsDown, ShieldCheck } from 'lucide-react';

export function ProfileBand({ merchant, feedbacks }) {
  return (
    <section className="profile-band" aria-label="商家画像">
      <div className="pb-top">
        <div className="pb-identity">
          <div className={`pb-avatar tone-${merchant.avatarTone}`}>{merchant.avatarText}</div>
          <div className="pb-id-text">
            <div className="pb-name-row">
              <h2>{merchant.name}</h2>
              <span className={`type-badge ${merchant.type === '企卖' ? 'is-qi' : 'is-ge'}`}>
                {merchant.type}
              </span>
              <span className="soft-badge">{merchant.typeNote}</span>
              {merchant.coldStart && (
                <span className="soft-badge is-amber">
                  <Sparkles size={12} />
                  冷启动 · 画像学习中
                </span>
              )}
            </div>
            <p className="pb-summary">{merchant.portraitSummary}</p>
          </div>
        </div>

        <div className="pb-stats">
          {merchant.stats.map((st) => (
            <div className="pb-stat" key={st.label}>
              <span className="pb-stat-label">{st.label}</span>
              <strong className="pb-stat-value">{st.value}</strong>
              <em className="pb-stat-note">{st.note}</em>
            </div>
          ))}
        </div>
      </div>

      <div className="pb-bottom">
        <div className="pb-traits">
          <span className="pb-traits-label">
            <ShieldCheck size={13} />
            画像标签
          </span>
          {merchant.traits.map((t) => (
            <span className="trait-chip" key={t}>
              {t}
            </span>
          ))}
        </div>
        {feedbacks.length > 0 && (
          <div className="pb-feedback">
            <ThumbsDown size={13} />
            <span>
              已记录反馈：
              {feedbacks.map((f) => `「${f.reason}」`).join(' ')}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
