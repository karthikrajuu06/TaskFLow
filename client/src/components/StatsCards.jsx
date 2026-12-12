import { CheckCircle2, Clock, ListTodo, Loader2 } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: ListTodo,
    tone: 'teal',
  },
  {
    key: 'pending',
    label: 'Pending',
    icon: Clock,
    tone: 'amber',
  },
  {
    key: 'inProgress',
    label: 'In Progress',
    icon: Loader2,
    tone: 'cobalt',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    tone: 'emerald',
  },
];

export default function StatsCards({ stats }) {
  const total = stats.total || 0;

  return (
    <section className="stats-grid" aria-label="Task summary statistics">
      {CARDS.map(({ key, label, icon: Icon, tone }) => {
        const value = stats[key] ?? 0;
        const share =
          key === 'total'
            ? 'All items'
            : total > 0
              ? `${Math.round((value / total) * 100)}% of total`
              : '0% of total';

        return (
          <article key={key} className={`stat-card stat-card-${tone}`}>
            <div className="stat-card-header">
              <span className="stat-label">{label}</span>
              <div className={`stat-icon stat-icon-${tone}`} aria-hidden="true">
                <Icon size={18} />
              </div>
            </div>
            <div className="stat-card-bottom">
              <strong className="stat-value">{value}</strong>
              <span className="stat-share">{share}</span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
