export function TopicBanner({ topic, onOpenInsight }) {
  if (!topic) return null;

  return (
    <section className={`topic-banner tone-${topic.tone}`} aria-label={`${topic.title}专题解读`}>
      <div className="tb-main">
        <div className="tb-head">
          <span className="tb-dot" aria-hidden="true" />
          <strong>{topic.title}</strong>
          <span className="tb-desc">{topic.description}</span>
        </div>

        <div className="tb-tips">
          {topic.tips.map((tip) => (
            <p key={tip.label}>
              <em>{tip.label}</em>
              <span>{tip.text}</span>
            </p>
          ))}
        </div>
      </div>

      <button type="button" className="tb-insight" onClick={() => onOpenInsight?.(topic.id)}>
        节点解读
      </button>
    </section>
  );
}
