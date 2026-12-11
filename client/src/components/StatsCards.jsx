import { CheckCircle2, Clock, ListTodo, Loader2 } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: ListTodo,
    tone: 'indigo',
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
    tone: 'blue',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: CheckCircle2,
    tone: 'emerald',
  },
];

export default function StatsCards({ stats }) {
  return (
    <section className="stats-grid" aria-label="Task summary statistics">
      {CARDS.map(({ key, label, icon: Icon, tone }) => (
        <article key={key} className={`stat-card stat-card-${tone}`}>
          <div className="stat-card-content">
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{stats[key] ?? 0}</strong>
          </div>
          <div className={`stat-icon stat-icon-${tone}`} aria-hidden="true">
            <Icon size={22} />
          </div>
        </article>
      ))}
    </section>
  );
}
