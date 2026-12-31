import { ArrowUpRight } from 'lucide-react';

export function TopicCard({ topic, onOpen }) {
  return (
    <button
      type="button"
      className={`topic-card tone-${topic.tone}`}
      onClick={() => onOpen(topic.id)}
      aria-label={`${topic.title}，${topic.statusLabel}`}
    >
      <span className="tc-top">
        <span className="tc-status">
          <span className="tc-dot" />
          {topic.statusLabel}
        </span>
        <span className="tc-arrow">
          <ArrowUpRight size={14} />
        </span>
      </span>
      <span className="tc-title">{topic.title}</span>
      <span className="tc-meta">
        近7日搜索 <b>+{topic.searchGrowth}%</b>
      </span>
    </button>
  );
}
