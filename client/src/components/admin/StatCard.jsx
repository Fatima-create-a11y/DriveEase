
import { ArrowUpRight } from 'lucide-react';
import './StatCard.css';

function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <div className="stat-card-icon" style={color ? { color } : {}}>
          {Icon && <Icon size={21} strokeWidth={1.8} />}
        </div>

        {change && (
          <span className="stat-card-change">
            <ArrowUpRight size={13} />
            {change}
          </span>
        )}
      </div>

      <div className="stat-card-info">
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </article>
  );
}

export default StatCard;
