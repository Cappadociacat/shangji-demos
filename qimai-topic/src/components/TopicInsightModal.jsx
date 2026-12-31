import { useEffect } from 'react';
import { ShieldCheck, Sparkles, X } from 'lucide-react';

export function TopicInsightModal({ topic, onClose }) {
  useEffect(() => {
    if (!topic) return undefined;
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label={`${topic.title}节点解读`}>
      <button type="button" className="modal-backdrop" aria-label="关闭节点解读" onClick={onClose} />
      <div className={`modal-card insight-modal tone-${topic.tone}`}>
        <div className="modal-head">
          <div>
            <span className="modal-kicker">
              <Sparkles size={13} />
              节点解读
            </span>
            <h2>{topic.title}</h2>
          </div>
          <button type="button" className="icon-close" aria-label="关闭" onClick={onClose}>
            <X size={17} />
          </button>
        </div>

        <p className="insight-desc">{topic.description}</p>

        <div className="insight-metrics">
          {topic.insight.metrics.map((metric) => (
            <div className="insight-metric" key={metric.label}>
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              <em>{metric.note}</em>
            </div>
          ))}
        </div>

        <div className="insight-evidence">
          <h3>为什么现在值得做</h3>
          <ul>
            {topic.insight.evidence.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="insight-source">
          <ShieldCheck size={14} />
          <span>{topic.insight.source}</span>
        </div>
      </div>
    </div>
  );
}
